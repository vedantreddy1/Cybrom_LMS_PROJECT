import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import OTP from "@/models/authentication/otp";

export async function POST(req: NextRequest) {
  await ensureDb();
  const { pin } = await req.json();
 

  try {
    // find otp
    const res = await OTP.findOne({ otp: pin });
    if (!res) {
      return NextResponse.json(
        { message: "Not Matched OTP ❌" },
        { status: 400 }
      );
    }

    // delete otp after verified
    await OTP.deleteOne({ otp: pin });

    return NextResponse.json(
      { data: res, message: "OTP Verified ✅" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Server error", error },
      { status: 500 }
    );
  }
}
