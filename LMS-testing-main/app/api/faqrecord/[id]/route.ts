import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import CourseFAQ from "@/models/faqsection";

export async function GET(req: NextRequest, context: any) {
  const { id } = await context.params;
  await ensureDb();
  try {
    const faq = await CourseFAQ.findById(id);
    return NextResponse.json({ data: faq });
  } catch {
    return NextResponse.json({ error: "FAQ not found" }, { status: 404 });
  }
}

export async function PATCH(req: NextRequest, context: any) {
  const { id } = await context.params;
  await ensureDb();
  const body = await req.json();
  try {
    const updated = await CourseFAQ.findByIdAndUpdate(id, body, { new: true });
    return NextResponse.json({
      message: "FAQ updated Successfully",
      data: updated,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to update FAQ" },
      { status: 400 }
    );
  }
}

export async function DELETE(req: NextRequest, context: any) {
  const { id } = await context.params;
  await ensureDb();
  try {
    await CourseFAQ.findByIdAndDelete(id);
    return NextResponse.json({ message: "FAQ deleted Successfully" });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete FAQ" },
      { status: 400 }
    );
  }
}

// Search FAQs
export async function POST(req: NextRequest, context: any) {
  await ensureDb();

  try {
    const { id: query } = await context.params;
    let faqs;
    if (query) {
      faqs = await CourseFAQ.find({
        $or: [
          { courseTitle: { $regex: query, $options: "i" } },
          { "faqs.question": { $regex: query, $options: "i" } },
          { "faqs.answer": { $regex: query, $options: "i" } },
          { slug: { $regex: query, $options: "i" } },
        ],
      });
    } else {
      faqs = await CourseFAQ.find({});
    }

    return NextResponse.json({ data: faqs });
  } catch (err) {
    console.error("Search error:", err);
    return NextResponse.json(
      { error: "Failed to search FAQs" },
      { status: 400 }
    );
  }
}
