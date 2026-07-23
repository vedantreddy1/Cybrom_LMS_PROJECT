import { ensureDb } from "@/lib/api/db";
import Projects from "@/models/CoursedetailsSchemas/Projects";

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

    const Project = await Projects.findById(id);
    if (!Project) {
      return NextResponse.json(
        { message: "Project not found" },
        { status: 404 },
      );
    }
    return NextResponse.json(Project);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch Project" },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();
    const { id } = await params;

    const body = await req.json();

    const Project = await Projects.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
    return NextResponse.json(Project);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to update Project" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();

    const { id } = await params;

    await Projects.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete Project" },
      { status: 500 },
    );
  }
}