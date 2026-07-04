// app/api/seo/[id]/route.ts
import { ensureDb } from "@/lib/api/db";
import SEO from "@/models/SEO";
import { NextRequest, NextResponse } from "next/server";

export async function GET(_req: NextRequest, context: any) {
  const { id } = context.params;
  try {
    await ensureDb();
    const item = await SEO.findById(id).lean();
    if (!item) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true, data: item });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}

export async function PUT(_req: NextRequest, context: any) {
  const { id } = context.params;
  try {
    const body = await _req.json();
    await ensureDb();
    const item = await SEO.findByIdAndUpdate(id, body, { new: true });
    if (!item) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true, data: item });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, context: any) {
  const { id } = context.params;
  try {
    await ensureDb();
    const item = await SEO.findByIdAndDelete(id);
    if (!item) return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true, data: item });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
