// app/api/firstpage/benefits/route.ts

import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Benefits from "@/models/benefits"; // Capitalized model convention

import cloudinary from "@/lib/cloudinary";
// GET all benefits
export async function GET(req: NextRequest) {
  try {
    await ensureDb();
    const data = await Benefits.find(); // fetch from MongoDB
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("GET Benefits Error:", error);
    return NextResponse.json({ error: "Failed to fetch benefits" }, { status: 500 });
  }
}



export async function POST(req: NextRequest) {
  try {
    await ensureDb();

    const body = await req.json();
    

    // Upload images to Cloudinary
    for (const section of body.sections) {
      for (const item of section.items) {
        if (item.images && item.images.length > 0) {
          const uploadedUrls: string[] = [];
          for (const img of item.images) {
            // If img is a base64 string or file path
            const uploadResult = await cloudinary.uploader.upload(img, {
              folder: "benefits", // optional folder
            });
            uploadedUrls.push(uploadResult.secure_url);
          }
          item.images = uploadedUrls;
        }
      }
    }

    const benefit = new Benefits(body);
    await benefit.save();

    

    return NextResponse.json(benefit, { status: 201 });
  } catch (error) {
    console.error("❌ POST Benefits Error:", error);
    return NextResponse.json({ error: "Failed to create benefit" }, { status: 500 });
  }
}
