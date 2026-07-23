// app/api/video-sections/route.ts
import { NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import VideoSection from "@/models/VideoSection";

// GET all video sections
export async function GET() {
  await ensureDb();
  const sections = await VideoSection.find();
  return NextResponse.json(sections);
}

// POST new video section
export async function POST(_req: Request) {
  await ensureDb();
  const body = await _req.json();

  const section = await VideoSection.create(body);
  return NextResponse.json(section, { status: 201 });
}
