// app/api/cta/[id]/route.ts
import { NextResponse,NextRequest } from "next/server";
import Cta from "@/models/Cta";
import { ensureDb } from "@/lib/api/db";
export async function GET(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  const doc = await Cta.findById(id).lean();
  if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(doc);
}

export async function PUT(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  const body = await _req.json();
  const updated = await Cta.findByIdAndUpdate(id, body, { new: true }).lean();
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  await Cta.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
