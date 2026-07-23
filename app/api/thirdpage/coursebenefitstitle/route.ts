import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import CourseBenefitsTitle from "@/models/thirdpage/coursebenefitstitle";

export async function POST(req: NextRequest) {
  await ensureDb();
  try {
    const body = await req.json();
    const created = await CourseBenefitsTitle.create(body);
    return NextResponse.json(created);
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}


export async function GET(req: NextRequest) {
  await ensureDb();
  try {
    const carddata = await CourseBenefitsTitle.find();
    return NextResponse.json({data:carddata,success:true});
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}

