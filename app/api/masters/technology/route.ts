import { ensureDb } from "@/lib/api/db";
import Technology from "@/models/CoursedetailsSchemas/Technology";
import MediaAsset from "@/models/MasterModels/MediaAsset";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    await ensureDb();
    const technologies = await Technology.find()
      .populate("mediaAssetId")
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json(technologies);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch the technologies" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDb();
    const body = await req.json();

    const media = await MediaAsset.findById(body.mediaAssetId);

     const existingTechnology = await Technology.findOne({
         name: {
           $regex: `^${body.name}$`,
           $options: "i",
         },
         slug: {
           $regex: `^${body.slug}$`,
           $options: "i",
         },
       });

    if(existingTechnology){
       return NextResponse.json(
         { message: "This technology already present !" },
         { status: 400 },
       );
    }

    body.icon = media.fileUrl;
    const technology = await Technology.create({
      name: body.name,
      slug: body.slug,
      icon: body.icon,
      mediaAssetId: body.mediaAssetId,
      category: body.category,
      isActive: body.isActive ?? true,
    });
    return NextResponse.json(technology, { status: 201 });
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        message: error.message || "Failed to create technology",
      },
      { status: 500 },
    );
  }
}
