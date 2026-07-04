import { NextRequest, NextResponse } from "next/server";
import homeCrousel from "@/models/homepage/homecrousel";
import { ensureDb } from "@/lib/api/db";
// Create carousel
export async function POST(req: NextRequest) {
  await ensureDb();
  try {
    const body = await req.json(); // expecting { images: [{ url: "..." }] }
    const doc = await homeCrousel.create(body); // ✅ no wrapping
    return NextResponse.json(doc, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create carousel" }, { status: 500 });
  }
}


// Get all carousels
export async function GET() {
  await ensureDb();
  try {
    const docs = await homeCrousel.find().sort({ createdAt: -1 });
    return NextResponse.json(docs, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch carousels" }, { status: 500 });
  }
}

