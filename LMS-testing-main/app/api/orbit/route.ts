
// /app/api/orbit/route.ts
import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import OrbitContent from "@/models/OrbitContent";

export async function GET() {
  try {
    await ensureDb();
    const docs = await OrbitContent.find().sort({ createdAt: -1 });
    return NextResponse.json(docs || []);
  } catch (error) {
    console.error("Orbit API error:", error);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(req: NextRequest) {
  await ensureDb();
  const body = await req.json();
  const doc = await OrbitContent.create(body);
  return NextResponse.json(doc);
}
