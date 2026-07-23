import { NextRequest, NextResponse } from "next/server"
import Projects from "@/models/secondpage/projects";
import { ensureDb } from "@/lib/api/db";
// CREATE PROJECT
export async function POST(req: NextRequest) {
  try {
    await ensureDb();

    const body = await req.json();

    const { program, subprogram, projects } = body;

    let existing = await Projects.findOne({ program, subprogram });

    if (existing) {
      const updatedProjects = [...existing.projects];

     projects.forEach((newProj: any) => {
  const existingIndex = updatedProjects.findIndex((p: any) =>
    p.tabtitle === newProj.tabtitle &&
    p.types.length === newProj.types.length &&
    newProj.types.every((t: string) => p.types.includes(t))
  );

  if (existingIndex !== -1) {
    // 🔁 ADD tabs to existing project
    const existingProj = updatedProjects[existingIndex];

    newProj.tabs.forEach((newTab: any) => {
      const tabExists = existingProj.tabs.some(
        (tab: any) => tab.tabHeading === newTab.tabHeading
      );

      if (!tabExists) {
        existingProj.tabs.push(newTab);
      }
    });

    updatedProjects[existingIndex] = existingProj;
  } else {
    // 🆕 NEW PROJECT (new tabtitle)
    updatedProjects.push(newProj);
  }
});


      existing.projects = updatedProjects;
      await existing.save();

      return NextResponse.json({
        success: true,
        message: "Projects merged successfully",
        data: existing,
      });
    }

    // No document → create new
    const newDoc = await Projects.create({
      program,
      subprogram,
      projects,
    });

    return NextResponse.json({
      success: true,
      message: "New program created with projects",
      data: newDoc,
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Failed to create/update project" },
      { status: 500 }
    );
  }
}




// GET ALL PROJECTS
export async function GET(req: NextRequest) {
  try {
    await ensureDb();
    const projects = await Projects.find();
    return NextResponse.json({ success: true, data: projects });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch projects' });
  }
}
