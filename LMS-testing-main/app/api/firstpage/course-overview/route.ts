import { NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import CourseOverview from "@/models/CourseOverview";

export async function GET() {
  try {
    await ensureDb();

    const data = await CourseOverview.find().sort({ createdAt: -1 }).lean();

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Error fetching course overviews", error: error.message },
      { status: 500 }
    );
  }
}
export async function POST(req: Request) {
  try {
    await ensureDb();

    const body = await req.json();
    if (!body.sections || !Array.isArray(body.sections)) {
      return NextResponse.json({ error: "Invalid sections" }, { status: 400 });
    }

    // Save all sections
    const createdSections = await Promise.all(
      body.sections.map(async (sec: any) => {
        const slug = sec.type || sec.subprogram || sec.program || "";

        return await CourseOverview.create({
          slug,
          title: sec.title,
          subHeading: sec.subHeading,
          items: sec.headingContents.map((hc: any) => ({
            heading: hc.heading,
            content: hc.content,
          })),
          imageUrls: sec.imageUrls || [],
        });
      })
    );

    return NextResponse.json(createdSections, { status: 201 });
  } catch (err: any) {
    console.error("API Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
