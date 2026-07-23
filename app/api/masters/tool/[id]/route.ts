import  Tools  from '@/models/CoursedetailsSchemas/Tools';
import { ensureDb } from "@/lib/api/db";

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

    const Tool = await Tools.findById(id);
    if (!Tool) {
      return NextResponse.json(
        { message: "Tool not found" },
        { status: 404 },
      );
    }
    return NextResponse.json(Tool);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch Tool" },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();
    const { id } = await params;

    const body = await req.json();

    const Tool = await Tools.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
    return NextResponse.json(Tool);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to update Tool" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();

    const { id } = await params;

    await Tools.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete Tool" },
      { status: 500 },
    );
  }
}