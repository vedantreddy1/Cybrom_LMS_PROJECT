import { ensureDb } from "@/lib/api/db";
import Technology from "@/models/CoursedetailsSchemas/Technology";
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

    const technology = await Technology.findById(id);
    if (!technology) {
      return NextResponse.json(
        { message: "Technology not found" },
        { status: 404 },
      );
    }
    return NextResponse.json(technology);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch technology" },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();
    const { id } = await params;

    const body = await req.json();

    const technology = await Technology.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
    return NextResponse.json(technology);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to update technology" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();

    const { id } = await params;

    await Technology.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete technology" },
      { status: 500 },
    );
  }
}