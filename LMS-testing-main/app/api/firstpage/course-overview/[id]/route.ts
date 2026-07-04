import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import CourseOverview from "@/models/CourseOverview";

// ✅ GET a single course by ID
export async function GET(_req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    await ensureDb();
    const params = await context.params;
    const doc = await CourseOverview.findById(params.id).lean();
    if (!doc) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(doc);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// ✅ UPDATE a course by ID
export async function PUT(_req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    await ensureDb();
    const params = await context.params;
    const body = await _req.json();

    const updated = await CourseOverview.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true, // makes sure validation rules in schema are applied
    });

    if (!updated) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

// ✅ DELETE a course by ID
export async function DELETE(_req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    await ensureDb();
    const params = await context.params;

    const deleted = await CourseOverview.findByIdAndDelete(params.id);

    if (!deleted) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Course deleted" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
