import { ensureDb } from "@/lib/api/db";
import Career from "@/models/CoursedetailsSchemas/Career";
import Highlights from "@/models/CoursedetailsSchemas/Highlights";
import Projects from "@/models/CoursedetailsSchemas/Projects";
import Skill from "@/models/CoursedetailsSchemas/Skill";
import Technology from "@/models/CoursedetailsSchemas/Technology";
import Tools from "@/models/CoursedetailsSchemas/Tools";
import Topic from "@/models/MasterModels/Topic";
import "@/models/MasterModels/MediaAsset";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await ensureDb();

    // const [technologies, tools, skills, careers, highlights, projects,topics] =
    //   await Promise.all([
    //     Technology.find({ isActive: true }).lean(),
    //     Tools.find({ isActive: true }).lean(),
    //     Skill.find({ isActive: true }).lean(),
    //     Career.find({ isActive: true }).lean(),
    //     Highlights.find({ isActive: true }).lean(),
    //     Projects.find({ isActive: true }).lean(),
    //     Topic.find({ isActive: true }).lean(),
    //   ]);
const [technologies, tools, skills, careers, highlights, projects, topics] =
  await Promise.all([
    Technology.find({ isActive: true }).populate("mediaAssetId").lean(),

    Tools.find({ isActive: true }).populate("mediaAssetId").lean(),

    Skill.find({ isActive: true }).populate("mediaAssetId").lean(),

    Career.find({ isActive: true }).lean(),

    Highlights.find({ isActive: true }).populate("mediaAssetId").lean(),

    Projects.find({ isActive: true }).populate("mediaAssetId").lean(),

    Topic.find({ isActive: true })
      .populate("mediaAssetId")
      .populate("technologyIds")
      .lean(),
  ]);
    return NextResponse.json({
      technologies,
      tools,
      skills,
      careers,
      highlights,
      projects,
      topics,
    });
  } catch (error) {
    console.error("GET /api/masters failed");
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to fetch masters",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}
