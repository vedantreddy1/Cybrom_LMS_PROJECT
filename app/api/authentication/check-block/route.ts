// app/api/auth/check-block/route.ts
import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import SignUp from "@/models/authentication/signup";

export async function POST(req: NextRequest) {
  try {
    await ensureDb(); 
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ blocked: false }, { status: 200 });
    }

    const user = await SignUp.findOne({ email });
    if (!user || !user.isBlocked || !user.blockUntil) {
      return NextResponse.json({ blocked: false }, { status: 200 });
    }

    const now = new Date();
    if (user.blockUntil > now) {
      const minutes = Math.ceil((user.blockUntil.getTime() - now.getTime()) / 60000);
      return NextResponse.json({ blocked: true, minutes }, { status: 200 });
    }

    // If block expired, reset user
    user.isBlocked = false;
    user.failedAttempts = 0;
    user.blockUntil = null;
    await user.save();

    return NextResponse.json({ blocked: false }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ blocked: false }, { status: 500 });
  }
}
