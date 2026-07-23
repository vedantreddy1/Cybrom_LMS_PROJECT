import { ensureDb } from "@/lib/api/db";
import Highlights from "@/models/CoursedetailsSchemas/Highlights";

import { NextRequest, NextResponse } from "next/server";
interface Params {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();
    const { id } = await params;

    const Highlight = await Highlights.findById(id);
    if (!Highlight) {
      return NextResponse.json(
        { message: "Highlight not found" },
        { status: 404 },
      );
    }
    return NextResponse.json(Highlight);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch Highlight" },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();
    const { id } = await params;

    const body = await req.json();

    const Highlight = await Highlights.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
    return NextResponse.json(Highlight);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to update Highlight" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();

    const { id } = await params;

    await Highlights.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete Highlight" },
      { status: 500 },
    );
  }
}