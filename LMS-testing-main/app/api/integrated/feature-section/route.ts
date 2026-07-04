import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import FeatureSection from "@/models/integrated/feature-section";

export async function GET() {
  await ensureDb();
  try {
    const features = await FeatureSection.find();
    return NextResponse.json(features);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  await ensureDb();
  const data = await req.json();

  try {
    const feature = new FeatureSection(data);
    await feature.save();
    return NextResponse.json({ success: true, feature });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
