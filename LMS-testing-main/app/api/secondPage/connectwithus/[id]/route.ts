import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import ConnectWithUs from "@/models/secondpage/connectwithus";

export async function GET(req:NextRequest,context:any){
  await ensureDb();
  const { id } = await context.params;
  try {
    const contact = await ConnectWithUs.findById(id);
    return NextResponse.json({
      data: contact,
      message: "Conect with form created successfully"
    },{status:200})
  } catch (error:any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}


// ✅ UPDATE method
export async function PATCH(req: NextRequest, context: any) {
  const { id } = await context.params;
  await ensureDb();
  const body = await req.json();
  try {
    const {...updateData} = body;

    if (!id) {
      return NextResponse.json(
        { error: "ID is required for update" },
        { status: 400 }
      );
    }

    const updatedDoc = await ConnectWithUs.findByIdAndUpdate(
      id,
      {...updateData,formdata:updateData.formdata},
      { new: true } // returns updated document
    );

    if (!updatedDoc) {
      return NextResponse.json(
        { error: "Record not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "ConnectWithUs updated successfully", data: updatedDoc },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error updating connectwithus:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(req:NextRequest,context:any){
  await ensureDb();
  const { id } = await context.params;
  try {
    const contact = await ConnectWithUs.findByIdAndDelete(id);
    return NextResponse.json({
      data: contact,
      message: "Conect with form deleted successfully"
    },{status:200})
  } catch (error:any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

