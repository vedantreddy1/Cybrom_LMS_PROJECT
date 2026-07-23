import { ensureDb } from "@/lib/api/db";
import Highlights from "@/models/CoursedetailsSchemas/Highlights";

import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    await ensureDb();
    const Highlight = await Highlights.find()
      .populate("mediaAssetId")
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json(Highlight);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch the Highlight" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDb();
    const body = await req.json();
  
    const Highlight = await Highlights.create({
      title: body.title,
      icon: body.icon,
      mediaAssetId: body.mediaAssetId,
      isActive: body.isActive,
    });
    return NextResponse.json(Highlight, { status: 201 });
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        message: error.message || "Failed to create Highlight",
      },
      { status: 500 },
    );
  }
}
