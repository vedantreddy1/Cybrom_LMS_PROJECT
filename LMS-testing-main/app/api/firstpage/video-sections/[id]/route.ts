import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import VideoSection from "@/models/VideoSection";

// ✅ GET
export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  await ensureDb();

  const { id } = await context.params;
  const section = await VideoSection.findById(id);

  return NextResponse.json(section);
}

// ✅ PUT (Update)
export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  await ensureDb();

  const body = await req.json();
  const { id } = await context.params;

  const section = await VideoSection.findByIdAndUpdate(id, body, {
    new: true,
  });

  return NextResponse.json(section);
}

// ✅ DELETE
export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  await ensureDb();

  const { id } = await context.params;
  await VideoSection.findByIdAndDelete(id);

  return NextResponse.json({ success: true });
}