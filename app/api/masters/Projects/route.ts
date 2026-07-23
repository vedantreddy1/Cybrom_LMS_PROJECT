import { ensureDb } from "@/lib/api/db";
import Projects from "@/models/CoursedetailsSchemas/Projects";

import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    await ensureDb();
    const Project = await Projects.find()
      .populate("mediaAssetId")
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json(Project);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch the Project" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDb();
    const body = await req.json();

    const existProject = await Projects.findOne({
      title: body.title,
      slug: body.slug,
    });
    if (existProject) {
      return NextResponse.json(
        { message: "This Project already exist !" },
        { status: 400 },
      );
    }

    const Project = await Projects.create({
      title: body.title,
      slug: body.slug,
      image: body.image,
      mediaAssetId: body.mediaAssetId,
      description: body.description,
      category: body.category,
      difficulty: body.difficulty,
      technologies: body.technologies,
      isActive: body.isActive,
    });
    return NextResponse.json(Project, { status: 201 });
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        message: error.message || "Failed to create Project",
      },
      { status: 500 },
    );
  }
}
