import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Bento from "@/models/integrated/Bento";

export async function PUT(_req: NextRequest, context: any) {
  await ensureDb();
  const body = await _req.json();
  const { id } = await context.params;

  const updated = await Bento.findByIdAndUpdate(id, body, {
    new: true,
  });

  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  await Bento.findByIdAndDelete(id);

  return NextResponse.json({ success: true });
}

// ✅ PATCH for reordering
export async function PATCH(_req: NextRequest) {
  await ensureDb();
  try {
    const { orderedIds } = await _req.json();

    if (!orderedIds || !Array.isArray(orderedIds)) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    // Update order field in MongoDB
    for (let i = 0; i < orderedIds.length; i++) {
      await Bento.findByIdAndUpdate(orderedIds[i], { order: i });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to reorder" }, { status: 500 });
  }
}
