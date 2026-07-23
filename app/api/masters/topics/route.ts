import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";

import Topic from "@/models/MasterModels/Topic";
import MediaAsset from "@/models/MasterModels/MediaAsset";

export async function GET() {
  try {
    await ensureDb();

    const topics = await Topic.find()
      .populate("technologyIds", "name")
      .populate("mediaAssetId", "name fileUrl")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(topics);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Failed to fetch topics" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDb();

    const body = await req.json();

    // const existUser = await Topic.findOne({ name: body.name, slug: body.slug });
    const existingTopic = await Topic.findOne({
      name: {
        $regex: `^${body.name}$`,
        $options: "i",
      },
      slug: {
        $regex: `^${body.slug}$`,
        $options: "i",
      },
    });
    if (existingTopic) {
      return NextResponse.json(
        { message: "This Topic is already present !" },
        { status: 400 },
      );
    }

    let icon = "";

    if (body.mediaAssetId) {
      const media = await MediaAsset.findById(body.mediaAssetId);

      if (media) {
        icon = media.fileUrl;
      }
    }

    const topic = await Topic.create({
      name: body.name,
      slug: body.slug,

      technologyIds: body.technologyIds || [],

      mediaAssetId: body.mediaAssetId,

      icon,

      isActive: body.isActive ?? true,
    });

    return NextResponse.json(topic, {
      status: 201,
    });
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        message: error.message || "Failed to create topic",
      },
      {
        status: 500,
      },
    );
  }
}
