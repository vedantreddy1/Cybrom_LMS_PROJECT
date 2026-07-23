import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import CourseBenefits from "@/models/thirdpage/coursebenefits";

export async function POST(req: NextRequest) {
  await ensureDb();
  try {
    const body = await req.json();
    const created = await CourseBenefits.create(body);
    return NextResponse.json(created);
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}


export async function GET(req: NextRequest) {
  await ensureDb();
  try {
    const carddata = await CourseBenefits.find();
    return NextResponse.json({data:carddata,success:true});
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}

