import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import CourseFAQ from "@/models/faqsection";

// Create new FAQ
export async function POST(req: NextRequest) {
  await ensureDb();
  const body = await req.json();
  const { slug, courseTitle, faqs } = body;
  try {
    const faq = await CourseFAQ.create({ 
      slug:slug, 
      courseTitle, 
      faqs 
    });
    return NextResponse.json({ message: "FAQ created Successfully", data: faq }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create FAQ" }, { status: 400 });
  }
}

// Get all FAQs
export async function GET(req: NextRequest) {
  await ensureDb();
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "10", 10);
  const skip = (page - 1) * limit;

  try {
    const [faqs, total] = await Promise.all([
      CourseFAQ.find().skip(skip).limit(limit),
      CourseFAQ.countDocuments()
    ]);

    return NextResponse.json({
      data: faqs,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch FAQs" }, { status: 500 });
  }
}
