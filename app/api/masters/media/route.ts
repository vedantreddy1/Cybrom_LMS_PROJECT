import { connectDB } from "@/lib/db";
import MediaAsset from "@/models/MasterModels/MediaAsset";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();

    const media = await MediaAsset.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: media,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 },
    );
  }
}
export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();

    const existMedia = await MediaAsset.findOne({name:body.name,slug:body.slug});
    if(existMedia){
       return NextResponse.json(
            { message: "This Media name/slug is already exist ! " },
            { status: 400 },
          );
    }

    const media = await MediaAsset.create(body);

    return NextResponse.json({
      success: true,
      data: media,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 },
    );
  }
}
