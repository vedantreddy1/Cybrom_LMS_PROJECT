import { NextRequest, NextResponse } from "next/server";
import CourseSchema from "@/models/CourseSchema";
import { ensureDb } from "@/lib/api/db";
export async function GET(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  const course = await CourseSchema.findById(id).populate("program").exec();
  return NextResponse.json(course);
}

export async function PATCH(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  const data = await _req.json();
  const updated = await CourseSchema.findByIdAndUpdate(id, data, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  await CourseSchema.findByIdAndDelete(id);
  return NextResponse.json({ message: "Deleted successfully" });
}
