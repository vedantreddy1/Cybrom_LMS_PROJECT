import { NextRequest, NextResponse } from "next/server";
import ProjectsTitle from "@/models/secondpage/projecttitle";
import { ensureDb } from "@/lib/api/db";
// 🟢 GET All Projects
export async function GET() {
  try {
    await ensureDb();
    const projects = await ProjectsTitle.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: projects });
  } catch (error) {
    return NextResponse.json(
      { error:"error fetching data" },
      { status: 500 }
    );
  }
}

// 🟡 POST Create New Project
export async function POST(req:NextRequest) {
  try {
    await ensureDb();
    const body = await req.json();
   
    const project = await ProjectsTitle.create(body);

    return NextResponse.json({ success: true, data: project });
  } catch (error) {
    return NextResponse.json(
      { error:'error creating post'},
      { status: 500 }
    );
  }
}

export async function PUT(req:NextRequest) {
  try {
    await ensureDb();
    const body = await req.json();
    const { id, ...rest } = body;

    const updated = await ProjectsTitle.findByIdAndUpdate(id, rest, {
      new: true,
    });

    if (!updated)
      return NextResponse.json(
        { success: false, message: "Project not found" },
        { status: 404 }
      );

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json(
      {error:'ERROR ON UPDATING DATA'},
      { status: 500 }
    );
  }
}
