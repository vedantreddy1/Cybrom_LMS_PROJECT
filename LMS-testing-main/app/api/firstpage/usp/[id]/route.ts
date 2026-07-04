import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import USPSection from "@/models/usp";

export async function GET(_req: NextRequest, context: any) {
  await ensureDb();
  const doc = await USPSection.findById(context.params.id).lean();
  if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(doc);
}

export async function PUT(_req: NextRequest, context: any) {
  try {
    await ensureDb();
    const body = await _req.json();

    if (body.usps && body.usps.length) {
      body.usps = body.usps.map((u: any, i: number) => ({ ...u, cardNumber: i + 1 }));
    }

    const updated = await USPSection.findByIdAndUpdate(context.params.id, body, { new: true });
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(updated);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, context: any) {
  await ensureDb();
  const deleted = await USPSection.findByIdAndDelete(context.params.id);
  if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ success: true });
}
