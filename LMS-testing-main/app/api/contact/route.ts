import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Contact from "@/models/Contact";

export async function GET() {
  await ensureDb();
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: contacts });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  await ensureDb();
  const body = await req.json();
  try {
    const contact = await Contact.create(body);
    return NextResponse.json({ success: true, data: contact }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}
