import { ensureDb } from "@/lib/api/db";
import TestimonialItem from "@/models/testimonialSchema"
import { NextRequest, NextResponse } from "next/server"

ensureDb();// Create a testimonial item
export async function POST(req: NextRequest) {
  try {
    const {...data} = await req.json()
    const item = await TestimonialItem.create(data)
    return NextResponse.json({ success: true, data: item }, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}

// Get testimonial items (optionally by parent)

export async function GET(req: NextRequest) {
  try {
    await ensureDb();

    // Fetch all testimonial items, sorted by newest first
    const items = await TestimonialItem.find().sort({ createdAt: -1 });

    return NextResponse.json(
      { success: true, data: items },
      { status: 200 }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
