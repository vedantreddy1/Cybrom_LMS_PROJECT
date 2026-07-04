import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Category from "@/models/Category";

export async function GET() {
  await ensureDb();
  const categories = await Category.find();
  return NextResponse.json(categories);
}

export async function POST(req: NextRequest) {
  await ensureDb();
  const body = await req.json();
  const category = await Category.create(body);
  return NextResponse.json(category);
}
