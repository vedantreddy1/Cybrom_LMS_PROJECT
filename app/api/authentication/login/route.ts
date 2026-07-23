import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Login from "@/models/authentication/signup";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Store failed attempts: { ip: { attempts, blockedUntil } }
const loginAttempts = new Map<string, { attempts: number; blockedUntil: number }>();

export async function POST(req: NextRequest) {
  try {
    await ensureDb();

    const ip = req.headers.get("x-forwarded-for") || "unknown";
    const now = Date.now();

    // Check block status
    const record = loginAttempts.get(ip);
    if (record && record.blockedUntil > now) {
      const minutes = Math.ceil((record.blockedUntil - now) / 60000);
      return NextResponse.json(
        { message: `Too many failed attempts. Try again after ${minutes} minutes. 🚫` },
        { status: 429 }
      );
    }

    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required ❌" },
        { status: 400 }
      );
    }

    const user = await Login.findOne({ email });
    if (!user) {
      return handleFailedAttempt(ip);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return handleFailedAttempt(ip);
    }

    // Success login → reset attempts
    loginAttempts.delete(ip);

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET_KEY! || "defaultsecret",
      { expiresIn: "60d" }
    );

    return NextResponse.json(
      { data: user, token, message: "Login successful ✅" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "User login failed ❌" },
      { status: 500 }
    );
  }
}

// 🔥 Helper function for wrong password attempt
function handleFailedAttempt(ip: string) {
  const now = Date.now();
  const record = loginAttempts.get(ip) || { attempts: 0, blockedUntil: 0 };
  record.attempts += 1;

  if (record.attempts >= 3) {
    record.blockedUntil = now + 60 * 60 * 1000; // block for 1 hour
    loginAttempts.set(ip, record);

    return NextResponse.json(
      { message: "Too many wrong attempts. IP blocked for 1 hour 🚫" },
      { status: 429 }
    );
  }

  loginAttempts.set(ip, record);

  return NextResponse.json(
    { message: `Wrong password ❌ (${record.attempts}/3 attempts used)` },
    { status: 401 }
  );
}
