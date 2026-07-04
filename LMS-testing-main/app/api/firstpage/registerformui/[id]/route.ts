import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import RegisterFormUI from "@/models/registerformui";

// GET single form
export async function GET(req: NextRequest, context: any) {
  try {
    await ensureDb();
    const id = await context.params.id;
    const form = await RegisterFormUI.findById(id);
    if (!form) {
      return NextResponse.json(
        { success: false, error: "Not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: form });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

// UPDATE form
export async function PATCH(req: NextRequest, context: any) {
  try {
    await ensureDb();
    const body = await req.json();
    const id = await context.params.id;
    const updated = await RegisterFormUI.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

// DELETE form
export async function DELETE(
  req: NextRequest,
  context:any
) {
  try {
    await ensureDb();
     const id = await context.params.id
    const deleted = await RegisterFormUI.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
