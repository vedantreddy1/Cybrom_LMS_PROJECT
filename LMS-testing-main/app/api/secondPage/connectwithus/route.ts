import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import ConnectWithUs from "@/models/secondpage/connectwithus";

export async function POST(req: NextRequest) {
  await ensureDb();
  const body = await req.json();

  try {
    const data = await ConnectWithUs.create(body);
    return NextResponse.json(
      { message: "ConnectWithUs saved successfully", data: data },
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
    const contact = await ConnectWithUs.find();
    return NextResponse.json({
      data: contact,
      message: "Conect with form created successfully"
    })
  } catch (error:any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}