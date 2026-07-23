import { NextRequest, NextResponse } from "next/server";
import Comparison from "@/models/homepage/comparison";
import { ensureDb } from "@/lib/api/db";
import { deleteFromCloudinary } from "@/lib/getPublicid";

// ✅ DELETE comparison by ID (with Cloudinary cleanup)
export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const awaitedParams = await params;
  const id = awaitedParams.id;
  try {
    await ensureDb();

    if (!id)
      return NextResponse.json(
        { success: false, message: "ID missing" },
        { status: 400 }
      );

    const data = await Comparison.findById(id);
    if (!data)
      return NextResponse.json(
        { success: false, message: "Comparison not found" },
        { status: 404 }
      );

    // Delete images from Cloudinary
    if (data.cybrom?.image) await deleteFromCloudinary(data.cybrom.image);
    if (data.competitor?.image) await deleteFromCloudinary(data.competitor.image);

    // Delete record from DB
    await Comparison.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Comparison deleted successfully",
    });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}

// ✅ PUT: Update comparison and delete old images if replaced
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const awaitedParams = await params;
  const id = awaitedParams.id;
  try {
    await ensureDb();
    const body = await req.json();

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Missing comparison ID" },
        { status: 400 }
      );
    }

    // Validate payload
    if (!body.cybrom || !body.competitor) {
      return NextResponse.json(
        { success: false, message: "Invalid payload" },
        { status: 400 }
      );
    }

    const existing = await Comparison.findById(id);
    if (!existing) {
      return NextResponse.json(
        { success: false, message: "Comparison not found" },
        { status: 404 }
      );
    }

    // 🧹 Delete old images only if a new one is being uploaded
    if (
      body.cybrom?.image &&
      existing.cybrom?.image &&
      body.cybrom.image !== existing.cybrom.image
    ) {
      await deleteFromCloudinary(existing.cybrom.image);
    }

    if (
      body.competitor?.image &&
      existing.competitor?.image &&
      body.competitor.image !== existing.competitor.image
    ) {
      await deleteFromCloudinary(existing.competitor.image);
    }

    // ✅ Update document
    const updatedComparison = await Comparison.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    return NextResponse.json({
      success: true,
      comparison: updatedComparison,
      message: "Comparison updated successfully",
    });
  } catch (err: any) {
    console.error("Update error:", err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const awaitedParams = await params;
  const id = awaitedParams.id;
  try {
    await ensureDb();

    if (!id)
      return NextResponse.json(
        { success: false, message: "ID missing" },
        { status: 400 }
      );

    const data = await Comparison.findById(id);
    if (!data)
      return NextResponse.json(
        { success: false, message: "Comparison not found" },
        { status: 404 }
      );

    return NextResponse.json({
      data,
      success: true,
      message: "Comparison deleted successfully",
    });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}