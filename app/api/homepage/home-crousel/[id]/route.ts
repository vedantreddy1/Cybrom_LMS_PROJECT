// /api/homepage/home-crousel/route.ts
import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import homeCrousel from "@/models/homepage/homecrousel";

export async function POST(req: NextRequest) {
  await ensureDb();
  try {
    const body = await req.json();
    const doc = await homeCrousel.create(body);
    return NextResponse.json(doc, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to create carousel" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const awaitedParams = await params;
  const id = awaitedParams.id;
  await ensureDb();
  try {
    const body = await req.json();
    const updated = await homeCrousel.findByIdAndUpdate(id, body, { new: true });
    if (!updated) return NextResponse.json({ error: "Carousel not found" }, { status: 404 });
    return NextResponse.json(updated);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to update carousel" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const awaitedParams = await params;
  const id = awaitedParams.id;
  await ensureDb();
  try {
    const deleted = await homeCrousel.findByIdAndDelete(id);
    if (!deleted) return NextResponse.json({ error: "Carousel not found" }, { status: 404 });
    return NextResponse.json({ message: "Carousel deleted successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to delete carousel" }, { status: 500 });
  }
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const awaitedParams = await params;
  const id = awaitedParams.id;
  await ensureDb();
  try {
    const doc = await homeCrousel.findById(id);
    if (!doc) return NextResponse.json({ error: "Carousel not found" }, { status: 404 });
    return NextResponse.json(doc);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch carousel" }, { status: 500 });
  }
}
