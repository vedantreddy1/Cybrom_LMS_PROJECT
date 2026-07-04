import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Benefits from "@/models/benefits";

// GET a single section
export async function GET(_req: NextRequest, context: any) {
  try {
    await ensureDb();
    const { sectionId } = await context.params;

    // Find the document containing this section
    const benefitDoc = await Benefits.findOne({ "sections._id": sectionId });
    if (!benefitDoc) {
      return NextResponse.json({ error: "Section not found" }, { status: 404 });
    }

    // Find the section inside the document
    const section = benefitDoc.sections.id(sectionId);
    return NextResponse.json(section, { status: 200 });
  } catch (error) {
    console.error("GET section error:", error);
    return NextResponse.json({ error: "Failed to fetch section" }, { status: 500 });
  }
}

// PATCH update a section
export async function PATCH(_req: NextRequest, context: any) {
  try {
    await ensureDb();
    const { sectionId } = await context.params;
    const body = await _req.json();

    // 🔍 Find the document containing this section
    const benefitDoc = await Benefits.findOne({ "sections._id": sectionId });
    if (!benefitDoc) {
      return NextResponse.json({ error: "Section not found" }, { status: 404 });
    }

    // ✨ Find and update the section
    const section = benefitDoc.sections.id(sectionId);
    if (!section) throw new Error("Section not found inside document");

    // 🧠 Update section-level fields
    section.sectionName = body.sectionName;
    section.colorCode = body.colorCode || section.colorCode; // ✅ new: text color update

    // 🧱 Update items inside the section
    section.items = body.items.map((item: any) => ({
      title: item.title || "",
      description: item.description || "",
      images: item.images || [],
      bgColor: item.bgColor || "#ffffff", // ✅ new: background color per item
    }));

    await benefitDoc.save();

    return NextResponse.json(section, { status: 200 });
  } catch (error) {
    console.error("PATCH section error:", error);
    return NextResponse.json(
      { error: "Failed to update section" },
      { status: 500 }
    );
  }
}
export async function DELETE(_req: NextRequest, context: any) {
  try {
    await ensureDb();
    const { sectionId } = await context.params;

    // Find the document containing this section
    const benefitDoc = await Benefits.findOne({ "sections._id": sectionId });
    if (!benefitDoc) {
      return NextResponse.json({ error: "Section not found" }, { status: 404 });
    }

    // Remove the section from the array
    benefitDoc.sections.id(sectionId).deleteOne();

    await benefitDoc.save();

    return NextResponse.json({ message: "Section deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("DELETE section error:", error);
    return NextResponse.json({ error: "Failed to delete section" }, { status: 500 });
  }
}