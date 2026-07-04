import { ensureDb } from "@/lib/api/db";
import Testimonial from "@/models/testimonial"
import { NextRequest, NextResponse } from "next/server"

ensureDb();// Create a new testimonial
export async function POST(req: NextRequest) {
  try {
    const { title, description } = await req.json()
    if (!title || !description) {
      return NextResponse.json({ error: "Title and description required" }, { status: 400 })
    }
    const testimonial = await Testimonial.create({ title, description })
    return NextResponse.json({ success: true, data: testimonial }, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}

// Get all testimonials
export async function GET() {
  try {
    const testimonials = await Testimonial.find()
    return NextResponse.json({ success: true, data: testimonials }, { status: 200 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}


