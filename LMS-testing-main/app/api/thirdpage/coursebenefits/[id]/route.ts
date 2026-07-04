import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import CourseBenefits from "@/models/thirdpage/coursebenefits";

export async function PATCH(req: NextRequest, context:any) {
  await ensureDb();
  const { id } = await context.params;
  try {
    const body = await req.json();
    const updated = await CourseBenefits.findByIdAndUpdate(id, body, {
      new: true,
    });
    return NextResponse.json({data:updated,message:"data updated successfully"});
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}

export async function GET(req: NextRequest,context:any) {
  await ensureDb();
  try {
    const { id: cardId } = await context.params;
    const course = await CourseBenefits.findById(cardId)
    return NextResponse.json({ cards: course, success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest,context:any) {
  await ensureDb();
  try {
    const { id } = await context.params;
    await CourseBenefits.findByIdAndDelete(id)
    return NextResponse.json({success: true, message:"Data deleted successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error }, { status: 500 });
  }
}
