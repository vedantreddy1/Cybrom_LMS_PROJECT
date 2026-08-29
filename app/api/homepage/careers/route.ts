import { NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Career from "@/models/homepage/careers";

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  try {
    await ensureDb();

    const careers = await Career.find({})
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(careers, {
      status: 200,
    });
  } catch (error: any) {
    console.error("❌ CAREERS GET ERROR:", error);

    return NextResponse.json(
      {
        error: error?.message || "Failed to fetch careers",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(req: Request) {
  try {
    console.log("=================================");
    console.log("🚀 CAREER CREATE START");
    console.log("=================================");

    // DB
    await ensureDb();

    console.log("✅ Database connected");

    // Request body
    const data = await req.json();

    console.log("📥 Incoming career:", data);

    // Validate title
    if (!data?.title?.trim()) {
      return NextResponse.json(
        {
          error: "Title is required",
        },
        {
          status: 400,
        }
      );
    }

    const title = data.title.trim();

    const careerData = {
      title,
      role: data.role?.trim() || title,
      slug: data.slug?.trim() || createSlug(title),
      description: data.description || "",
      imageTop: data.imageTop || "",
      imageBottom: data.imageBottom || "",
    };

    console.log("📦 Data going to MongoDB:");
    console.log(careerData);

    const career = await Career.create(careerData);

    console.log("✅ SAVED SUCCESSFULLY:", career._id);

    return NextResponse.json(
      {
        success: true,
        message: "Career created successfully",
        career,
      },
      {
        status: 201,
      }
    );
  } catch (error: any) {
    console.error("=================================");
    console.error("❌ CAREER CREATE ERROR");
    console.error("=================================");
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Failed to create career",
        name: error?.name,
      },
      {
        status: 500,
      }
    );
  }
}