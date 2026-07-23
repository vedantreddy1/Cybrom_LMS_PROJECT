// /app/api/homepage/comparison/route.ts
import { NextRequest, NextResponse } from "next/server";
import Comparison from "@/models/homepage/comparison";
import { ensureDb } from "@/lib/api/db";
;

export async function POST(req: NextRequest) {
  try {
    await ensureDb();
    const body = await req.json();

    // Validate payload
    if (!body.cybrom || !body.competitor) {
      return NextResponse.json({ success: false, message: "Invalid payload" }, { status: 400 });
    }

    const comparison = await Comparison.create(body);
    return NextResponse.json({ success: true, comparison });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    // Connect to MongoDB
    await ensureDb();

    // Fetch all comparisons sorted by newest first
    const comparisons = await Comparison.find().sort({ createdAt: -1 });

    // Return success response
    return NextResponse.json({ success: true, data: comparisons }, { status: 200 });
  } catch (err: any) {
    console.error("Error fetching comparisons:", err);

    // Return error response
    return NextResponse.json(
      { success: false, error: err.message || "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const body = await req.json();
    const id = body.id;

    if (!id) {
      return NextResponse.json({ success: false, message: "ID is required" }, { status: 400 });
    }

    await ensureDb();
    await Comparison.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: "Comparison deleted" });
  } catch (err: any) {
    console.error("Error deleting comparison:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}


