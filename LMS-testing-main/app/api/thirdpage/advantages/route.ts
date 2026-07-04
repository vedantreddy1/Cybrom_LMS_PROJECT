import { NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import advantage from "@/models/thirdpage/advantage";


// GET all
export async function GET(req: Request) {
  await ensureDb();

  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");
  const skip = (page - 1) * limit;

  const total = await advantage.countDocuments();
  const totalPages = Math.ceil(total / limit);

  const advantages = await advantage.find({}).skip(skip).limit(limit);

  return NextResponse.json({
    data: advantages,
    totalPages,
    total,
    currentPage: page,
  });
}

// CREATE new
export async function POST(req: Request) {
  await ensureDb();
  const body = await req.json();
  const created = await advantage.create(body);
  return NextResponse.json(created);
}
