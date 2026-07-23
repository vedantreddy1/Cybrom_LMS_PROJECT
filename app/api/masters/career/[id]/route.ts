import { ensureDb } from "@/lib/api/db";
import Career from "@/models/CoursedetailsSchemas/Career";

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

    const Careers = await Career.findById(id);
    if (!Careers) {
      return NextResponse.json(
        { message: "Careers not found" },
        { status: 404 },
      );
    }
    return NextResponse.json(Careers);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch Careers" },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();
    const { id } = await params;

    const body = await req.json();

    const Careers = await Career.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
    return NextResponse.json(Careers);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to update Careers" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();

    const { id } = await params;

    await Career.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete Careers" },
      { status: 500 },
    );
  }
}
