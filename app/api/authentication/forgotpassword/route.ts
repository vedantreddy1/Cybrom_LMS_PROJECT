import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { ensureDb } from "@/lib/api/db";
import OTP from "@/models/authentication/otp"

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER || "",
    pass: process.env.EMAIL_PASS || "",
  },
});

export async function POST(req: NextRequest) {
  await ensureDb();
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  try {
    const { email } = await req.json();
 
    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email is required" },
        { status: 400 }
      );
    }
    await OTP.create({
      otp:otp
    });

    const mailOptions = {
      from: process.env.EMAIL_USER || '',
      to: email,
      subject: "Password Reset Request",
      html: `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
    <h2 style="color: #333;">OTP Verification</h2>
    <p>We received a request to verify your account. Use the OTP below to complete the verification:</p>
    <div style="margin: 30px 0; text-align: center;">
      <span style="background-color: #007bff; color: white; padding: 12px 24px; font-size: 24px; letter-spacing: 4px; border-radius: 4px; display: inline-block;">
        ${otp}
      </span>
    </div>
    <p style="color: #666; font-size: 14px;">
      This OTP is valid for <strong>10 minutes</strong>. Please do not share it with anyone.
    </p>
    <p style="color: #666; font-size: 14px;">
      If you didn’t request this code, you can safely ignore this email.
    </p>
  </div>
`,
    };

    const info = await transporter.sendMail(mailOptions);


    return NextResponse.json(
      {
        success: true,
        message: "Password reset email sent successfully",
        messageId: info.messageId,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { success: false, message: "Failed to send email", error: error.message },
      { status: 500 }
    );
  }
}
