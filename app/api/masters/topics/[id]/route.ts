import { NextRequest, NextResponse } from "next/server";

import { ensureDb } from "@/lib/api/db";

import Topic from "@/models/MasterModels/Topic";
import MediaAsset from "@/models/MasterModels/MediaAsset";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();

    const { id } = await params;

    const topic = await Topic.findById(id).populate("technologyIds", "name");

    return NextResponse.json(topic);
  } catch (error) {
    return NextResponse.json({ message: "Failed" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();

    const { id } = await params;

    const body = await req.json();

    let icon = body.icon;

    if (body.mediaAssetId) {
      const media = await MediaAsset.findById(body.mediaAssetId);

      if (media) {
        icon = media.fileUrl;
      }
    }

    const topic = await Topic.findByIdAndUpdate(
      id,
      {
        ...body,
        icon,
      },
      {
        new: true,
      },
    );

    return NextResponse.json(topic);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to update topic",
      },
      {
        status: 500,
      },
    );
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  try {
    await ensureDb();

    const { id } = await params;

    await Topic.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Failed to delete topic",
      },
      {
        status: 500,
      },
    );
  }
}
