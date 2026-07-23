// app/api/data/route.ts
import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import AIprogramsTitle from "@/models//thirdpage/aiprogramtitle";

// GET: Get all data or single by id
export async function GET(req: NextRequest, context: any) {
  await ensureDb();
  try {
    const id = await context.params.id;
    if (id) {
      const data = await AIprogramsTitle.findById(id);
      if (!data)
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json(data);
    } else {
      const allData = await AIprogramsTitle.find();
      return NextResponse.json(allData);
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT: Update data by id
export async function PATCH(req: NextRequest, context: any) {
  await ensureDb();
  const id = await context.params.id;
  try {
    const body = await req.json(); 
    const insertedData = await AIprogramsTitle.findByIdAndUpdate(id,{...body});
    return NextResponse.json(
      { message: "Data inserted successfully", data: insertedData },
      { status: 201 }
    );
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE: Delete data by id
export async function DELETE(req: NextRequest, context: any) {
  await ensureDb();
  try {
    const id = await context.params.id;
    if (!id)
      return NextResponse.json({ error: "ID required" }, { status: 400 });

    const deletedData = await AIprogramsTitle.findByIdAndDelete(id);
    if (!deletedData)
      return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json({ message: "Deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
