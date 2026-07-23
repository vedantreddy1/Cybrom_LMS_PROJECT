import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Career from "@/models/homepage/careers";
import { deleteFromCloudinary } from "@/lib/getPublicid";

// POST: Search by title/description
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await ensureDb();
  const { id } = await params;

  try {
    // Build the search condition
    const query: any = {
      $or: [
        { title: { $regex: id, $options: "i" } },
        { description: { $regex: id, $options: "i" } },
      ],
    };

    const careers = await Career.find(query);

    if (!careers || careers.length === 0) {
      return NextResponse.json({ error: "Career not found" }, { status: 404 });
    }

    return NextResponse.json({ data: careers }, { status: 200 });
  } catch (err: any) {
    console.error("Search Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// GET: Fetch by ID
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await ensureDb();
  const { id } = await params;
  try {
    const career = await Career.findById(id);
    if (!career)
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ data: career }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// PUT: Update by ID
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await ensureDb();
  const { id } = await params;

  try {
    const data = await req.json();
    const existingCareer = await Career.findById(id);

    if (!existingCareer) {
      return NextResponse.json({ error: "Career not found" }, { status: 404 });
    }

    const ex = existingCareer as {
      imageTop?: string;
      imageBottom?: string;
    };
    if (data.imageTop && data.imageTop !== ex.imageTop && ex.imageTop) {
      await deleteFromCloudinary(ex.imageTop);
    }
    if (data.imageBottom && data.imageBottom !== ex.imageBottom && ex.imageBottom) {
      await deleteFromCloudinary(ex.imageBottom);
    }

    const updated = await Career.findByIdAndUpdate(id, data, { new: true });
    return NextResponse.json(updated, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// DELETE: Delete by ID
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await ensureDb();
  const { id } = await params;
  try {
    const data = await Career.findById(id);
    if (data?.imageTop) await deleteFromCloudinary(data.imageTop);
    if (data?.imageBottom) await deleteFromCloudinary(data.imageBottom);
    await Career.findByIdAndDelete(id);
    return NextResponse.json(
      { message: "Career deleted successfully" },
      { status: 200 }
    );
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
