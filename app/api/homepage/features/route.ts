import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Features from "@/models//homepage/features";

export async function POST(req: NextRequest) {
  await ensureDb();
  const body = await req.json();

  try {
    const data = await Features.create(body);
    return NextResponse.json(
      { message: "Features saved successfully", data: data },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error saving connectwithus:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


export async function GET(req:NextRequest){
  await ensureDb();
  try {
    const benefits = await Features.find();
    return NextResponse.json({
      data: benefits,
      message: "Benefit section created successfully"
    })
  } catch (error:any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}