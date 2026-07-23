import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import NewsSection from "@/models/homepage/NewsSection";



export async function GET() {
  try {
    await ensureDb();
    const news = await NewsSection.find().sort({ createdAt: -1 });
    return NextResponse.json(news);
  } catch (error) {
    console.error("GET error:", error);
    return NextResponse.json({ error: "Failed to fetch news" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDb();
    const body = await req.json();
  
    const created = await NewsSection.create(body);
    return NextResponse.json(created);
  } catch (error) {
    
    return NextResponse.json({ error: "Failed to create news" }, { status: 500 });
  }
}

