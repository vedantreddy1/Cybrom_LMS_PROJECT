import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import advantage from "@/models/thirdpage/advantage";

export async function GET(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  const adv = await advantage.findById(id);
  return NextResponse.json(adv);
}

export async function PUT(req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  const body = await req.json();
  const updated = await advantage.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  await advantage.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
