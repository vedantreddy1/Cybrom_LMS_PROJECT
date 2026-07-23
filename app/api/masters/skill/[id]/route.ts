import { ensureDb } from "@/lib/api/db";
import Skill from "@/models/CoursedetailsSchemas/Skill";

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

    const Skills = await Skill.findById(id);
    if (!Skills) {
      return NextResponse.json(
        { message: "Skills not found" },
        { status: 404 },
      );
    }
    return NextResponse.json(Skills);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch Skills" },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();
    const { id } = await params;

    const body = await req.json();

    const Skills = await Skill.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
    return NextResponse.json(Skills);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to update Skills" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();

    const { id } = await params;

    await Skill.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete Skills" },
      { status: 500 },
    );
  }
}