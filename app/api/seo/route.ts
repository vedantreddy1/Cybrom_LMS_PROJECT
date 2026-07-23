// app/api/seo/route.ts
import { ensureDb } from "@/lib/api/db";
import SEO from "@/models/SEO";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await ensureDb();
    const items = await SEO.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, data: items });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await ensureDb();

    // Determine last selected value
    const lastValue =body.type || body.subprogram || body.program || body.page || "home";


    // Save it in a new field, e.g., `lastSelected`
    const dataToSave = { ...body, slug: lastValue };

    const item = await SEO.create(dataToSave);

    return NextResponse.json({ success: true, data: item }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}
