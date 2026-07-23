import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import AIprogramsTitle from "@/models//thirdpage/aiprogramtitle";

// POST Method
export async function POST(req: NextRequest) {
  await ensureDb();
  try {
    const body = await req.json(); // array of objects like you shared
    const insertedData = await AIprogramsTitle.create(body);
    return NextResponse.json(
      { message: "Data inserted successfully", data: insertedData },
      { status: 201 }
    );
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// 📌 Get all (populate relation)
export async function GET() {
  await ensureDb();
  try {
    const programs = await AIprogramsTitle.find();
    return NextResponse.json({ success: true, programs });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
