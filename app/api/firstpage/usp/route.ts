import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import USPSection from "@/models/usp";

export async function GET() {
  await ensureDb();
  const data = await USPSection.find().lean();
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  try {
    await ensureDb();
    const body = await req.json();
    
    // auto card numbers
    if (body.usps && body.usps.length) {
      body.usps = body.usps.map((u: any, i: number) => ({ ...u, cardNumber: i + 1 }));
    }

    const created = await USPSection.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
