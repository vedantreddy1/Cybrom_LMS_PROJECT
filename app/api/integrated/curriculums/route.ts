import { NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Curriculum from "@/models/integrated/Curriculum";

export async function GET() {
  await ensureDb();
  const items = await Curriculum.find().lean();
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  await ensureDb();
  const data = await req.json();
  const newItem = await Curriculum.create(data);
  return NextResponse.json(newItem);
}
