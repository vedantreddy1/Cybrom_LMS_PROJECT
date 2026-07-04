import { NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Career from "@/models/homepage/careers";

export async function GET() {
  try {
    await ensureDb();
    const careers = await Career.find();
    return NextResponse.json(careers || [], { status: 200 });
  } catch (err: any) {
    console.error("Careers API error:", err);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(req: Request) {
  await ensureDb();
  try {
    const data = await req.json();
 
    const career = await Career.create(data);
    return NextResponse.json(career, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
