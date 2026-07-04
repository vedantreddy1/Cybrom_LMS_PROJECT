import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import CourseBenefitsTitle from "@/models/thirdpage/coursebenefitstitle";

export async function PATCH(req: NextRequest, context:any) {
  await ensureDb();
  const { id } = await context.params;
  try {
    const body = await req.json();
    const updated = await CourseBenefitsTitle.findByIdAndUpdate(id, body, {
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
   
    if (!cardId) {
      return NextResponse.json({ error: "cardId is required" }, { status: 400 });
    }

    // find the document that has this card
    const course = await CourseBenefitsTitle.findById(cardId)
    return NextResponse.json({ data: course, success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest,context:any) {
  await ensureDb();
  try {
    const { id } = await context.params;
    await CourseBenefitsTitle.findByIdAndDelete(id)
    return NextResponse.json({success: true, message:"Data deleted successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error }, { status: 500 });
  }
}