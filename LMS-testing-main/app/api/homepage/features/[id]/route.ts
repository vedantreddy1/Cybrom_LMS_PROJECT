import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Features from "@/models/homepage/features";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await ensureDb();
  const { id } = await params;
  try {
    const contact = await Features.findById(id);
    return NextResponse.json({
      data: contact
    }, { status: 200 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

// UPDATE method
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await ensureDb();
  const body = await req.json();
  try {
    const { ...updateData } = body;

    if (!id) {
      return NextResponse.json(
        { error: "ID is required for update" },
        { status: 400 }
      );
    }

    const updatedDoc = await Features.findByIdAndUpdate(
      id,
      { ...updateData, formdata: updateData.formdata },
      { new: true } // returns updated document
    );

    if (!updatedDoc) {
      return NextResponse.json(
        { error: "Record not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Features updated successfully", data: updatedDoc },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error updating features:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await ensureDb();
  const { id } = await params;
  try {
    const contact = await Features.findByIdAndDelete(id);
    return NextResponse.json({
      data: contact,
      message: "Features section deleted successfully"
    }, { status: 200 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
