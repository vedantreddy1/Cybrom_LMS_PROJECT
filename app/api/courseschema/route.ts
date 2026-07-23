import { NextRequest, NextResponse } from "next/server";
import CourseSchema from "@/models/CourseSchema";
import { ensureDb } from "@/lib/api/db";
import mongoose from "mongoose";

export async function GET() {
  await ensureDb();
  const courses = await CourseSchema.find();
  return NextResponse.json(courses);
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
