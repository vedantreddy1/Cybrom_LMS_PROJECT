import { NextRequest, NextResponse } from 'next/server'
import { ensureDb } from "@/lib/api/db";
import WhyUs from '@/models/homepage/whyus'

// GET all WhyUs
export async function GET(req: NextRequest) {
  try {
    await ensureDb();

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    const skip = (page - 1) * limit;

    const total = await WhyUs.countDocuments();
    const data = await WhyUs.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }); // optional: sort by latest

    return NextResponse.json({
      data,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("GET WhyUs error:", error);
    return NextResponse.json({ message: "Failed to fetch data" }, { status: 500 });
  }
}

// POST new WhyUs
export async function POST(req: NextRequest) {
  await ensureDb();try {
    const body = await req.json()
    const newWhyUs = await WhyUs.create(body)
    return NextResponse.json({ message: 'Created successfully ✅', data: newWhyUs }, { status: 201 })
  } catch (err) {
    return NextResponse.json({ message: 'Failed to create ❌', error: err }, { status: 500 })
  }
}
