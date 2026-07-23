import { NextRequest, NextResponse } from "next/server";
import Coursedetails from "@/models/Coursedetails";
import { ensureDb } from "@/lib/api/db";
import mongoose from "mongoose";
import Program from "@/models/Program";
export async function GET(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  const course = await Coursedetails.findById(id).populate("program").exec();

  return NextResponse.json(course);
}

export async function PATCH(_req: NextRequest, context: any) {
  try {
    await ensureDb();

    const { id } = await context.params;

    const data = await _req.json();
    console.log(data)
    let programId;
    // === Resolve program ===
    if (data.program && data.program !== "") {
      if (mongoose.Types.ObjectId.isValid(data.program)) {
        data.program = new mongoose.Types.ObjectId(data.program);
        programId = data.program;
      } else {
        const programDoc = await Program.findOne({ slug: data.program });
        if (!programDoc)
          return NextResponse.json(
            { error: "Program not found" },
            { status: 404 },
          );
        data.program = programDoc._id;
        programId = programDoc._id;
      }
    }

    // --- Validate subprogram & type ---
    const programDoc = await Program.findById(programId);

    const subprogramDoc = programDoc?.subprograms?.find(
      (s: any) => s.slug === data.subprogram,
    );

    if (!subprogramDoc) {
      return NextResponse.json(
        { error: "Invalid subprogram" },
        { status: 400 },
      );
    }

    const typeDoc = subprogramDoc.types?.find(
      (t: any) => t.urlslug === data.type,
    );

    if (!typeDoc) {
      return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    }

    // === Resolve typeId ===
    if (data.typeId && data.typeId !== "") {
      if (mongoose.Types.ObjectId.isValid(data.typeId)) {
        data.typeId = new mongoose.Types.ObjectId(data.typeId);
      } else {
        const programDoc = await Program.findById(data.program);
        const typeDoc = programDoc?.subprograms?.find(
          (sub: any) => sub.slug === data.typeId,
        );
        if (!typeDoc)
          return NextResponse.json(
            { error: "Type not found" },
            { status: 404 },
          );
        data.typeId = typeDoc._id;
      }
    } else {
      delete data.typeId; // prevent casting errors
    }



    const duplicate = await Coursedetails.findOne({
      _id: { $ne: id },
      program: programId,
      subprograms: data.subprogram,
      type: data.type,
//       subprogramId: subprogramDoc._id,
// typeId: typeDoc._id,
    });

    if (duplicate) {
      return NextResponse.json(
        {
          error:
            "CourseDetails already exists for this Program/Subprogram/Type",
        },
        { status: 409 },
      );
    }



    // === Update ===
    const updated = await Coursedetails.findByIdAndUpdate(
      id,
      { $set: data },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updated) {
      return NextResponse.json(
        { error: "Document not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(updated);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Update failed" },
      { status: 500 },
    );
  }
}

export async function DELETE(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  await Coursedetails.findByIdAndDelete(id);

  return NextResponse.json({ message: "Deleted successfully" });
}
