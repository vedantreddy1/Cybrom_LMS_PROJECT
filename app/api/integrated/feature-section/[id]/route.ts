import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import FeatureSection from "@/models/integrated/feature-section";

export async function GET(_req: NextRequest, context: any) {
  await ensureDb();

  const { id } = await context.params;
  if (!id) {
    return NextResponse.json({ error: "ID is required" }, { status: 400 });
  }

  try {
    const feature = await FeatureSection.findById(id);
    if (!feature) {
      return NextResponse.json({ error: "Feature not found" }, { status: 404 });
    }
    return NextResponse.json(feature);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;

  if (!id) {
    return NextResponse.json({ error: "ID is required" }, { status: 400 });
  }

  try {
    const data = await _req.json();

    // Optional: Validate data.items is an array
    if (!data.items || !Array.isArray(data.items)) {
      return NextResponse.json({ error: "Invalid items data" }, { status: 400 });
    }

    const updatedFeature = await FeatureSection.findByIdAndUpdate(id, data, { new: true });

    if (!updatedFeature) {
      return NextResponse.json({ error: "Feature not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, updated: updatedFeature });
  } catch (err: any) {
    console.error("Error updating feature:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(_req: NextRequest, context: any) {
  await ensureDb();

  try {
    const data = await _req.json();
   
    const { featureId, items } = data;

    if (!featureId || !items) {
      return NextResponse.json({ error: "Invalid data" }, { status: 400 });
    }

    // Update the items array for the feature section
    const updated = await FeatureSection.findByIdAndUpdate(
      featureId,
      { items },
      { new: true }
    );

    return NextResponse.json({ success: true, updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  if (!id) return NextResponse.json({ error: "ID is required" }, { status: 400 });
  try {
    await FeatureSection.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
