import { ensureDb } from "@/lib/api/db";
import Career from "@/models/CoursedetailsSchemas/Career";

import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    await ensureDb();
    const Careers = await Career.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(Careers);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch the Careers" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDb();
    const body = await req.json();

    const Careers = await Career.create({
      role: body.role,
      slug: body.slug,
      salaryRange: body.salaryRange,

      isActive: body.isActive,
    });
    return NextResponse.json(Careers, { status: 201 });
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        message: error.message || "Failed to create Careers",
      },
      { status: 500 },
    );
  }
}
