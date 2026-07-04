import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Contact from "@/models/Contact";

export async function GET(_req: NextRequest, context: any) {
  const { id } = await context.params;
  await ensureDb();
  try {
    const contact = await Contact.findById(id);
    if (!contact) return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true, data: contact });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}

export async function PUT(_req: NextRequest, context: any) {
  const { id } = await context.params;
  await ensureDb();
  const body = await _req.json();
  try {
    const updated = await Contact.findByIdAndUpdate(id, body, { new: true });
    if (!updated) return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, context: any) {
  const { id } = await context.params;
  await ensureDb();
  try {
    const deleted = await Contact.findByIdAndDelete(id);
    if (!deleted) return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}
