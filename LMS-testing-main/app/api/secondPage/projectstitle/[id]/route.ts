import { NextRequest, NextResponse } from "next/server";
import ProjectsTitle from "@/models/secondpage/projecttitle";
import { ensureDb } from "@/lib/api/db";
// 🟠 PUT Update Existing Project

// 🔴 DELETE a Project
export async function DELETE(req:NextRequest,context:any) {
  try {
    await ensureDb();
    const id = await context.params.id;
    const deleted = await ProjectsTitle.findByIdAndDelete(id);

    if (!deleted)
      return NextResponse.json(
        { success: false, message: "Project not found" },
        { status: 404 }
      );

    return NextResponse.json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { error:"error while deleting data"},
      { status: 500 }
    );
  }
}
