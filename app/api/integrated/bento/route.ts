import { NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Bento from "@/models/integrated/Bento";

export async function POST(req: Request) {
  await ensureDb();
  const body = await req.json();

  const bento = await Bento.create(body);
  return NextResponse.json(bento, { status: 201 });
}

export async function GET() {
  await ensureDb();
  const data = await Bento.find().sort({ createdAt: -1 });
  return NextResponse.json(data);
}
