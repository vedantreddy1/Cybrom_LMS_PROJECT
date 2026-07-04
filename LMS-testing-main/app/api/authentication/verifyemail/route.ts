import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import VerifyEmail from "@/models/authentication/signup";
export async function POST(req: NextRequest) {
  try {
    await ensureDb();
    const { email} = await req.json();
   
    if (!email) {
      return NextResponse.json(
        { message: "Email is required ❌" },
        { status: 400 }
      );
    }
    const user = await VerifyEmail.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { message: "Invalid email address ❌" },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {message: "Email Verified successful ✅" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("VerifyEmail error:", error);
    return NextResponse.json(
      { error: "User VerifyEmail failed ❌"},
      { status: 500 }
    );
  }
}
