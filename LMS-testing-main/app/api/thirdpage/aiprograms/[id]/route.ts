// app/api/data/route.ts
import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import AIprograms from "@/models//thirdpage/aiprograms";

// GET: Get all data or single by id
export async function GET(req: NextRequest,context:any) {
  await ensureDb();
  try {
    const { id } = await context.params;
    if (id) {
      const data = await AIprograms.findById(id);
      if (!data) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json(data);
    } else {
      const allData = await AIprograms.find();
      return NextResponse.json(allData);
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT: Update data by id
export async function PATCH(req: NextRequest,context:any) {
  await ensureDb();
  try {
    const { id } = await context.params;
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    const body = await req.json();
    const updatedData = await AIprograms.findByIdAndUpdate(id, body, { new: true });

    if (!updatedData) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ message: "Updated successfully", data: updatedData });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE: Delete data by id
export async function DELETE(req: NextRequest,context:any) {
  await ensureDb();
  try {
    const { id } = await context.params;
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    const deletedData = await AIprograms.findByIdAndDelete(id);
    if (!deletedData) return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json({ message: "Deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
