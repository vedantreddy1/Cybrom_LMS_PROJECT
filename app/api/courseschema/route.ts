import { NextRequest, NextResponse } from "next/server";
import CourseSchema from "@/models/CourseSchema";
import { ensureDb } from "@/lib/api/db";
import mongoose from "mongoose";

export async function GET() {
  await ensureDb();
  const courses = await CourseSchema.find().populate("program" , "title subprograms");
 const result = courses.map((course) => {
   const program: any = course.program;

   let subprogramTitle = "";

  //  for (const sub of program.subprograms) {
  //    if (
  //      sub.types.some(
  //        (t: any) => t.slug === course.type || t.urlslug === course.type,
  //      )
  //    ) {
  //      subprogramTitle = sub.title;
  //      break;
  //    }
  //  }
const dataScienceTypes = [
  "full-stack-data-science-with-ai-course",
  "full-stack-data-science-gen-ai-course",
];

if (dataScienceTypes.includes(course.type)) {
  subprogramTitle = "Data Science";
} else {
  for (const sub of program.subprograms) {
    const match = sub.types.find(
      (t: any) => t.slug === course.type || t.urlslug === course.type,
    );

    if (match) {
      subprogramTitle = sub.title;
      break;
    }
  }
}
   return {
     ...course.toObject(),
     programTitle: program.title,
     subprogramTitle,
   };
 });

  return NextResponse.json(result);
  //  const courses = await CourseSchema.find()
  //    .populate("program", "title slug")
  //    .populate({
  //      path: "typeId",
  //      select: "title slug subProgram",
  //      populate: {
  //        path: "subProgram",
  //        select: "title slug",
  //      },
  //    });
  // return NextResponse.json(courses);
}

export async function POST(req: NextRequest) {
  try {
    await ensureDb();
    const data = await req.json();

    const payload = {
      ...data,
      program: new mongoose.Types.ObjectId(data.program),
      typeId: data.typeId ? new mongoose.Types.ObjectId(data.typeId) : undefined,
    };

    // ✅ Check for existing course with same type
    const existingCourse = await CourseSchema.findOne({ type: payload.type });
    if (existingCourse) {
      return NextResponse.json(
        { error: `Type "${payload.type}" already exists.` },
        { status: 400 }
      );
    }

    // Optional: also check typeId uniqueness if provided
    if (payload.typeId) {
      const existingTypeId = await CourseSchema.findOne({ typeId: payload.typeId });
      if (existingTypeId) {
        return NextResponse.json(
          { error: `Type ID "${payload.typeId}" already exists.` },
          { status: 400 }
        );
      }
    }

    // Create course
    const course = await CourseSchema.create(payload);

    return NextResponse.json(course, { status: 201 });
  } catch (err: any) {
    console.error(err);

    return NextResponse.json({ error: err.message || "Something went wrong" }, { status: 500 });
  }
}
