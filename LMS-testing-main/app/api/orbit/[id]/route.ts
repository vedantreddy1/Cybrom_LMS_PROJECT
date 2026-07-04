import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import OrbitContent from "@/models/OrbitContent";

export async function GET(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  const data = await OrbitContent.findById(id);
  return NextResponse.json(data);
}

export async function PUT(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  const body = await _req.json();
  const updated = await OrbitContent.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  await OrbitContent.findByIdAndDelete(id);
  return new NextResponse(null, { status: 204 });
}
