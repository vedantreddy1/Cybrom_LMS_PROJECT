import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Policy from "@/models/Policy";

export async function GET(_req: NextRequest, context: any) {
  await ensureDb();

  const policy = await Policy.findById(context.params.id);

  if (!policy) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(policy);
}

export async function PATCH(_req: NextRequest, context: any) {
  await ensureDb();

  const body = await _req.json();
  const { title, content } = body;

  const updated = await Policy.findByIdAndUpdate(
    context.params.id,
    { title, content },
    { new: true }
  );

  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, context: any) {
  await ensureDb();

  await Policy.findByIdAndDelete(context.params.id);

  return NextResponse.json({ message: "Deleted" }, { status: 204 });
}
