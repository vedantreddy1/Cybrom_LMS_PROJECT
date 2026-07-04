import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Contact from "@/models/secondpage/contact";

export async function POST(req: NextRequest) {
  await ensureDb();
  const body = await req.json();

  try {
    const data = await Contact.create(body);
    return NextResponse.json(
      { message: "Data saved successfully", data: data },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error saving Contact:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// ✅ GET method with pagination
export async function GET(req: NextRequest) {
  await ensureDb();

  try {
    // Extract query params (defaults: page=1, limit=10)
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    const skip = (page - 1) * limit;

    // Fetch data with pagination
    const [contacts, total] = await Promise.all([
      Contact.find().skip(skip).limit(limit).lean(),
      Contact.countDocuments(),
    ]);

    return NextResponse.json(
      {
        data: contacts,
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error fetching contacts:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}