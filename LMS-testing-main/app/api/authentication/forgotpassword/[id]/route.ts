import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import SignUp from "@/models/authentication/signup";
import bcrypt from "bcryptjs";

export async function PATCH(req: NextRequest, context: any) {
  await ensureDb();

  try {
    const email = context.params.id; // assuming email is passed as URL param
    const { password } = await req.json();

    if (!password) {
      return NextResponse.json(
        { error: "Password is required" },
        { status: 400 }
      );
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(password, 8);

    // Find the user by email and update password AND reset block/failures
    const updatedUser = await SignUp.findOneAndUpdate(
      { email }, // filter
      {
        password: hashedPassword,
        failedAttempts: 0,   // reset failed attempts
        isBlocked: false,    // remove block
        blockUntil: null,    // clear block time
      },
      { new: true, runValidators: true } // return updated doc
    );

    if (!updatedUser) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Password updated successfully ✅. Login block removed.",
    }, { status: 200 });

  } catch (err) {
    console.error("Update error:", err);
    return NextResponse.json(
      { error: "Failed to update user" },
      { status: 500 }
    );
  }
}
