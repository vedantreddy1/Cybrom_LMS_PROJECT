import { NextRequest, NextResponse } from "next/server";
import Hero from "@/models/homepage/home";
import { ensureDb } from "@/lib/api/db";
export async function PUT(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const awaitedParams = await params;
    const id = awaitedParams.id;

    await ensureDb();
    const body = await _req.json();

    // Quick required fields validation (allow partial for updates)
    if (!id) {
      return NextResponse.json({ error: "Missing id param" }, { status: 400 });
    }

    const hero = await Hero.findByIdAndUpdate(id, body, { new: true });
    if (!hero) {
      return NextResponse.json({ error: "Hero not found" }, { status: 404 });
    }
    console.log("✅ Hero updated:", hero._id);
    return NextResponse.json(hero);
  } catch (err: any) {
    console.error("❌ Hero PUT error:", err.message || err, err.stack);
    return NextResponse.json(
      {
        error: "Failed to update hero",
        details: err.message || "Unknown error",
        stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
      },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const awaitedParams = await params;
    const id = awaitedParams.id;
    console.log(id);
    await ensureDb();
    await Hero.findByIdAndDelete(id);
    return NextResponse.json({ message: "Hero deleted" });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to delete hero" },
      { status: 500 },
    );
  }
}
