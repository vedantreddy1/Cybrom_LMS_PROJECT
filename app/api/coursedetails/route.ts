import { NextRequest, NextResponse } from "next/server";
import Coursedetails from "@/models/Coursedetails";
import { ensureDb } from "@/lib/api/db";
import mongoose from "mongoose";
import Program from "@/models/Program"; // your Program model
export async function GET() {
  await ensureDb();
  const courses = await Coursedetails.find().populate("program").exec();
  return NextResponse.json(courses);
}

export async function POST(req: NextRequest) {
  try {
    await ensureDb();

    const data = await req.json();
    console.log(data);

    // --- Validate ---
    if (!data.type)
      return NextResponse.json({ error: "Type is required" }, { status: 400 });
    if (!data.program)
      return NextResponse.json(
        { error: "Program is required" },
        { status: 400 },
      );
    if (
      !data.courses ||
      !Array.isArray(data.courses) ||
      data.courses.length === 0
    )
      return NextResponse.json(
        { error: "At least one course is required" },
        { status: 400 },
      );

    let programId;
    let typeId;

    // --- Resolve program ---
    if (mongoose.Types.ObjectId.isValid(data.program)) {
      programId = new mongoose.Types.ObjectId(data.program);
    } else {
      const programDoc = await Program.findOne({ slug: data.program });
      if (!programDoc)
        return NextResponse.json(
          { error: "Program not found" },
          { status: 404 },
        );
      programId = programDoc._id;
    }

    // --- Validate subprogram & type ---
    const programDoc = await Program.findById(programId);

    const subprogramDoc = programDoc?.subprograms?.find(
      (s: any) => s.slug === data.subprogram,
    );

    if (!subprogramDoc) {
      return NextResponse.json(
        { error: "Invalid subprogram" },
        { status: 400 },
      );
    }

    const typeDoc = subprogramDoc.types?.find(
      (t: any) => t.urlslug === data.type,
    );

    if (!typeDoc) {
      return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    }

    // --- Resolve typeId (optional) ----
    if (data.typeId) {
      if (mongoose.Types.ObjectId.isValid(data.typeId)) {
        typeId = new mongoose.Types.ObjectId(data.typeId);
      } else {
        const programDoc = await Program.findById(programId);
        const typeDoc = programDoc?.subprograms?.find(
          (s: any) => s.slug === data.typeId,
        );
        if (!typeDoc)
          return NextResponse.json(
            { error: "Type not found" },
            { status: 404 },
          );
        typeId = typeDoc._id;
      }
    }

    // --- Final Payload ---
    const payload = {
      type: data.type,
      // subprogramId: subprogramDoc._id,
      // typeId,
      // typeId: typeDoc._id,
      subprograms: data.subprogram,
      program: programId,
      courses: data.courses, // entire array
      imageBanner: data.imageBanner || "",
    };

    const exists = await Coursedetails.findOne({
      program: programId,
      subprograms: data.subprogram,
      type: data.type,
    });

    if (exists) {
      return NextResponse.json(
        {
          error:
            "CourseDetails already exists for this Program/Subprogram/Type",
        },
        { status: 409 }, 
      );
    }

    const courseDoc = await Coursedetails.create(payload);

    return NextResponse.json(courseDoc, { status: 201 });
  } catch (err: any) {
    console.error("========== COURSE ERROR ==========");
    console.error(err);
    console.error("MESSAGE:", err.message);

    if (err.errors) {
      console.error("VALIDATION ERRORS:", err.errors);
    }

    return NextResponse.json(
      {
        error: err.message,
      },
      { status: 500 },
    );
  }
}
