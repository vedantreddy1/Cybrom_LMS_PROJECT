import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import RegistrationForm from "@/models/registrationform";

// Get single registration
export async function GET(req: NextRequest, context: any) {
  try {
    await ensureDb();
    const id = await context.params.id;
    const form = await RegistrationForm.findById(id);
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

// Update registration
export async function PATCH(req: NextRequest, context: any) {
  try {
    await ensureDb();
    const id = await context.params.id;
    const body = await req.json();
    const updated = await RegistrationForm.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Registration updated successfully",
      data: updated,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

// Delete registration
export async function DELETE(req: NextRequest, context: any) {
  try {
    await ensureDb();
    const id = await context.params.id;
    const deleted = await RegistrationForm.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      message: "Registration deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

// Search Students

export async function POST(req: NextRequest, context: any) {
  try {
    await ensureDb();
    const search = await context.params.id;
    const forms = await RegistrationForm.find({
      $or: [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { contact: { $regex: search, $options: "i" } },
        { branch: { $regex: search, $options: "i" } },
      ],
    });

    if (!forms || forms.length === 0) {
      return NextResponse.json(
        { success: false, error: "No results found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: forms });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
