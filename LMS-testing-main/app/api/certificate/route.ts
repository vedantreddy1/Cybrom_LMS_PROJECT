import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Certificate from "@/models/certificate";
import cloudinary from "@/lib/cloudinary";

// Allow file uploads (disable Next.js JSON parser)
export const config = {
  api: {
    bodyParser: false,
  },
};

export async function POST(req: NextRequest) {
  try {
    await ensureDb();

    const formData = await req.formData();
    const tabtitle = formData.get("tabtitle") as string;
    const subtitle = formData.get("subtitle") as string;
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const certificateFile = formData.get("certificate") as File | null;
    const logoFile = formData.get("logo") as File | null;

    let certificateUrl = "";

    if (certificateFile) {
      // Convert file to buffer
      const arrayBuffer = await certificateFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // Upload to Cloudinary
      const uploadRes = await new Promise<any>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "certificates" }, // optional folder
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(buffer);
      });

      certificateUrl = uploadRes.secure_url;
    }

    let logoUrl = "";
    if (logoFile) {
      // Convert file to buffer
      const arrayBuffer = await logoFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // Upload to Cloudinary
      const uploadRes = await new Promise<any>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "certificates" }, // optional folder
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(buffer);
      });

      logoUrl = uploadRes.secure_url;
    }

    // Save to MongoDB
    const newCertificate = await Certificate.create({
      tabtitle,
      logo: logoUrl,
      subtitle,
      title,
      description,
      certificate: certificateUrl,
    });

    return NextResponse.json(newCertificate, { status: 201 });
  } catch (error: any) {
    console.error("Error uploading certificate:", error);
    return NextResponse.json(
      { error: "Failed to upload certificate" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    await ensureDb();
    const { searchParams } = new URL(req.url);

    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    const skip = (page - 1) * limit;
    const total = await Certificate.countDocuments();
    const certificates = await Certificate.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return NextResponse.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      certificates,
    });
  } catch (error) {
    console.error("GET /api/certificate error:", error);
    return NextResponse.json(
      { error: "Failed to fetch certificates" },
      { status: 500 }
    );
  }
}
