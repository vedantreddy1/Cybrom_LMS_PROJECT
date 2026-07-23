import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Category from "@/models/Category";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await ensureDb();
  const { id } = await params;
  const category = await Category.findById(id);

  return NextResponse.json(category);
}

export async function PATCH(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await ensureDb();
  const { id } = await params;
  const body = await _req.json();

  const category = await Category.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json(category);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await ensureDb();
  const { id } = await params;
  await Category.findByIdAndDelete(id);

  return NextResponse.json({ message: "Category deleted" });
}
