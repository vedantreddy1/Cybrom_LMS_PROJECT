import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import RegistrationForm from "@/models/registrationform";
import { rateLimit } from "@/lib/rate-limit";

const IST_OFFSET_MINUTES = 5 * 60 + 30;

function getIndiaDayBoundary(value: string, endOfDay = false) {
  const [year, month, day] = value.split("-").map(Number);

  if (!year || !month || !day) {
    return new Date(value);
  }

  const utcTime =
    Date.UTC(
      year,
      month - 1,
      day,
      endOfDay ? 23 : 0,
      endOfDay ? 59 : 0,
      endOfDay ? 59 : 0,
      endOfDay ? 999 : 0
    ) -
    IST_OFFSET_MINUTES * 60 * 1000;

  return new Date(utcTime);
}

export async function POST(req: NextRequest) {
  try {
    await ensureDb();

    // 🔐 Rate limit
    const ip =
      req.headers.get("x-forwarded-for") ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (!rateLimit(ip)) {
      return NextResponse.json(
        { message: "Too many requests. Try later." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { name, email, contact, branch, website,courseInterest } = body;
    // 🛑 Honeypot
    if (website) {
      return NextResponse.json(
        { message: "Bot detected" },
        { status: 403 }
      );
    }

    // 🛑 Required fields
    if (!name || !email || !contact || !branch || !courseInterest) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // 🛑 Contact validation
    if (!/^\d{10}$/.test(contact)) {
      return NextResponse.json(
        { message: "Invalid contact number" },
        { status: 400 }
      );
    }

    

    // 🚫 EMAIL LIMIT CHECK (MAX 10)
    const emailCount = await RegistrationForm.countDocuments({ email });

    if (emailCount >= 10) {
      return NextResponse.json(
        {
          message:
            "This email has reached the maximum submission limit (10).",
        },
        { status: 429 }
      );
    }

    // ✅ Save data
    await RegistrationForm.create({
      name,
      email,
      contact,
      branch,
      courseInterest
    });

    return NextResponse.json(
      { success: true, message: "Registration successful!" },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST error:", err);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}


//
// ======================
// GET REGISTRATIONS
// ======================
export async function GET(req: NextRequest) {
  try {
    await ensureDb();

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);
    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const skip = (page - 1) * limit;

    const query: any = {};
    if (from && to) {
      query.createdAt = {
        $gte: getIndiaDayBoundary(from),
        $lte: getIndiaDayBoundary(to, true),
      };
    } else if (from) {
      query.createdAt = { $gte: getIndiaDayBoundary(from) };
    } else if (to) {
      query.createdAt = {
        $lte: getIndiaDayBoundary(to, true),
      };
    }

    const [forms, total] = await Promise.all([
      RegistrationForm.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      RegistrationForm.countDocuments(query),
    ]);

    return NextResponse.json({
      success: true,
      data: forms,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("GET error:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
