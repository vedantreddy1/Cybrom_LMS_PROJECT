import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Media from "@/models/Media";

export async function PUT(req: NextRequest, context: any) {
  try {
    await ensureDb();

    const { id } = await context.params;
    const body = await req.json();

    const media = await Media.findByIdAndUpdate(
      id,
      {
        $set: {
          title: body.title,
          imageUrl: body.imageUrl,
          category: body.category,
        },
      },
      { new: true, runValidators: true },
    );

    if (!media) {
      return NextResponse.json({ error: "Media not found" }, { status: 404 });
    }

    return NextResponse.json(media);
  } catch (error) {
    console.error("[MEDIA_PUT_ERROR]", error);

    return NextResponse.json(
      { error: "Failed to update media" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest, context: any) {
  try {
    await ensureDb();

    const { id } = await context.params;
    // const body = await req.json();

    const media = await Media.findByIdAndDelete(id);

    if (!media) {
      return NextResponse.json({ error: "Media not found" }, { status: 404 });
    }

    return NextResponse.json(media);
  } catch (error) {
    console.error("[MEDIA_PUT_ERROR]", error);

    return NextResponse.json(
      { error: "Failed to update media" },
      { status: 500 },
    );
  }
}
export async function GET(context: any) {
  try {
    await ensureDb();

    const { id } = await context.params;
    const media = await Media.findById(id).sort({
      createdAt: -1,
    });

    return NextResponse.json(media, { status: 200 });
  } catch (error) {
    console.error("[MEDIA_POST_ERROR]", error);

    return NextResponse.json(
      { error: "Failed to create media" },
      { status: 500 },
    );
  }
}
