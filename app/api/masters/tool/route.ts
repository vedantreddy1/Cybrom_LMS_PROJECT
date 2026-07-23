import { ensureDb } from "@/lib/api/db";
import Tools from "@/models/CoursedetailsSchemas/Tools";

import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    await ensureDb();
    const Tool = await Tools.find()
      .populate("mediaAssetId")
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json(Tool);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch the Tools" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDb();
    const body = await req.json();

     const existingTool = await Tools.findOne({
         name: {
           $regex: `^${body.name}$`,
           $options: "i",
         },
         slug: {
           $regex: `^${body.slug}$`,
           $options: "i",
         },
       });
    if(existingTool){
       return NextResponse.json(
            { message: "This tool name/slug already exist !" },
            { status: 400 },
          );
    }

    const Tool = await Tools.create({
      name: body.name,
      slug: body.slug,
      icon: body.icon,
      mediaAssetId: body.mediaAssetId,
      category: body.category,
      isActive: body.isActive ?? true,
    });
    return NextResponse.json(Tool, { status: 201 });
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        message: error.message || "Failed to create Tools",
      },
      { status: 500 },
    );
  }
}
