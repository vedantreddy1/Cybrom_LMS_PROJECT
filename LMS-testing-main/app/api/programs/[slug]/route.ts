import { NextRequest, NextResponse } from 'next/server';
import { ensureDb } from "@/lib/api/db";
import Program from '@/models/Program';

export async function GET(_req: NextRequest, context: any) {
  await ensureDb();
  const { slug } = await context.params;
  const program = await Program.findOne({ slug });
  return NextResponse.json(program || {});
}

export async function PUT(req: NextRequest, context: any) {
  await ensureDb();
  const { slug } = await context.params;
  const body = await req.json();
  const updated = await Program.findOneAndUpdate({ slug }, body, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, context: any) {
  await ensureDb();

  const { slug } = await context.params;
  if (!slug) {
    return NextResponse.json({ success: false, error: "Slug is required" }, { status: 400 });
  }

  try {
    const deletedProgram = await Program.findOneAndDelete({ slug });

    if (!deletedProgram) {
      return NextResponse.json({ success: false, message: "Program not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, deletedProgram });
  } catch (err: any) {
    console.error("Error deleting program:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
