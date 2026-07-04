import { ensureDb } from "@/lib/api/db";
import TestimonialItem from "@/models/testimonialSchema";
import { NextRequest, NextResponse } from "next/server";

// Update a testimonial item
export async function PATCH(req: NextRequest, context: any) {
  const params = await context.params;
  const id = params.id;
  await ensureDb();
  try {
    const { slug, bgcolor, branch, logo, image, name } = await req.json();
    if (!id)
      return NextResponse.json({ error: "ID is required" }, { status: 400 });

    const updated = await TestimonialItem.findByIdAndUpdate(
      id,
      { slug, bgcolor, branch, logo, image, name },
      { new: true }
    );
    return NextResponse.json({ success: true, data: updated }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// Delete a testimonial item
export async function DELETE(req: NextRequest, context: any) {
  await ensureDb();
  try {
    const params = await context.params;
    const id = params.id;
    if (!id)
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    const item = await TestimonialItem.findByIdAndDelete(id);
    return NextResponse.json(
      { success: true, message: "Deleted successfully" },
      { status: 200 }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function GET(req: NextRequest, context: any) {
  await ensureDb();
  try {
    const params = await context.params;
    const id = params.id;
    if (!id)
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    const item = await TestimonialItem.findById(id);
    return NextResponse.json(
      { data: item, success: true, message: "Fetched successfully" },
      { status: 200 }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest, context: any) {
  await ensureDb();

  try {
    const params = await context.params;
    const query = params.id;

    // If query is empty, return all items
    const filter = query
      ? {
          $or: [
            { slug: { $regex: query, $options: "i" } },
            { branch: { $regex: query, $options: "i" } },
          ],
        }
      : {};

    const items = await TestimonialItem.find(filter).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: items,
      message: items.length ? "Items found" : "No items found",
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
