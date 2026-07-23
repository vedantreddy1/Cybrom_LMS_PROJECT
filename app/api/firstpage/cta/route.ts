import { NextRequest, NextResponse } from "next/server";
import Cta from "@/models/Cta";
import { ensureDb } from "@/lib/api/db";
export async function GET() {
  await ensureDb();
  const ctas = await Cta.find({}).sort({ createdAt: -1 }).lean();
  return NextResponse.json(ctas);
}

export async function POST(req: NextRequest) {
  try {
    await ensureDb();
    const body = await req.json();

    const created = await Cta.create(body);

    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("CTA creation error:", err);
    return NextResponse.json({ error: "Failed to create CTA" }, { status: 500 });
  }
}
