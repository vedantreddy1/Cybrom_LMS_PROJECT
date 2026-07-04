import { NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Policy from "@/models/Policy";

export async function GET() {
  await ensureDb();
  const policies = await Policy.find().sort({ createdAt: -1 });
  return NextResponse.json(policies);
}

export async function POST(req: Request) {
  await ensureDb();
  const { title, content } = await req.json();


  const policy = await Policy.create({ title, content });

  return NextResponse.json(policy, { status: 201 });
}
