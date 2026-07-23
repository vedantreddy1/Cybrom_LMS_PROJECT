
import { ensureDb } from "@/lib/api/db";
import Testimonial from "@/models/testimonial"
import { NextRequest, NextResponse } from "next/server"

ensureDb();// Update a testimonial
export async function PATCH(req: NextRequest,context:any) {
  try {
    const {title, description } = await req.json()
    const id = context.params.id
    if (!id) return NextResponse.json({ error: "ID is required" }, { status: 400 })

    const updated = await Testimonial.findByIdAndUpdate(
      id,
      { title, description },
      { new: true }
    )
    return NextResponse.json({ success: true, data: updated }, { status: 200 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}


// Delete a testimonial
export async function DELETE(req: NextRequest,context:any) {
  ensureDb();
  try {
    const id = await context.params.id
    if (!id) return NextResponse.json({ error: "ID is required" }, { status: 400 })

    await Testimonial.findByIdAndDelete(id)
    return NextResponse.json({ success: true, message: "Deleted successfully" }, { status: 200 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}


export async function GET(req: NextRequest,context:any) {
  ensureDb();
  try {
    const id = await context.params.id
    if (!id) return NextResponse.json({ error: "ID is required" }, { status: 400 })

    const data = await Testimonial.findById(id)
    return NextResponse.json({data:data, success: true, message: "Deleted successfully" }, { status: 200 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}