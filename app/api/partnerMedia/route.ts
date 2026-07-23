import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Media from "@/models/Media";

export async function POST(req: NextRequest) {
  try {
    await ensureDb();
    // const formData = await req.formData();

    // const file = formData.get("file") as File;

    const body = await req.json(); //if file is there we cannot use body

    const media = await Media.create({
      title: body.title,
      imageUrl: body.imageUrl,
      category: body.category,
    });

    return NextResponse.json(media, { status: 201 });
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
}

export async function GET() {
  try {
    await ensureDb();
    const media = await Media.find().sort({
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
