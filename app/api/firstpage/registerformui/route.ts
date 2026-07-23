import { NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import RegisterFormUI from "@/models/registerformui";

// Create new form (POST) & Get all forms (GET)
export async function POST(req: Request) {
  try {
    await ensureDb();
    const body = await req.json();
    const newForm = await RegisterFormUI.create(body);
    return NextResponse.json({ success: true, data: newForm }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await ensureDb();
    const forms = await RegisterFormUI.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: forms });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
