import { NextRequest, NextResponse } from "next/server";
import Projects from "@/models/secondpage/projects";
import { ensureDb } from "@/lib/api/db";
import { deleteFromCloudinary } from "@/lib/getPublicid";

// GET ALL PROJECTS
export async function GET(req: NextRequest, context: any) {
  try {
    await ensureDb();
    const { id } = await context.params;
    const projects = await Projects.findById(id);
    return NextResponse.json({ success: true, data: projects });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch projects" });
  }
}
export async function PUT(req: NextRequest, context: any) {
  try {
    await ensureDb();

    const { id } = await context.params;
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Missing project ID" },
        { status: 400 }
      );
    }

    const body = await req.json();

    const updateData = {
      program: body.program,
      subprogram: body.subprogram,
      projects: body.projects, 
            type: body.type,
    };

    const updated = await Projects.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Project updated successfully",
      data: updated,
    });
  } catch (error) {
    console.error("PUT update error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to update project" },
      { status: 500 }
    );
  }
}


// Delete Method
export async function DELETE(req: NextRequest, context:any) {
  try {
    await ensureDb();
    const { id } = await context.params;

    // 🔍 Find project
    const project = await Projects.findById(id);
    if (!project) {
      return NextResponse.json(
        { success: false, message: "Project not found" },
        { status: 404 }
      );
    }

    // 🧹 Delete all Cloudinary images inside tabcontents
    if (project.tabcontents && project.tabcontents.length > 0) {
      await Promise.all(
        project.tabcontents.map(async (tab: any) => {
          if (tab.images && tab.images.length > 0) {
            await Promise.all(
              tab.images.map(async (img: { url: string }) => {
                try {
                
                  await deleteFromCloudinary(img.url);
                } catch (err) {
                  console.error(`Failed to delete Cloudinary image: ${img.url}`, err);
                }
              })
            );
          }
        })
      );
    }

    // 🗑️ Finally delete project from DB
    await Projects.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    console.error("DELETE /projects error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete project" },
      { status: 500 }
    );
  }
}