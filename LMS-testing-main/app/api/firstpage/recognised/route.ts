import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import Recognize from "@/models/recognised";
import { ensureDb } from "@/lib/api/db";
import cloudinary from "@/lib/cloudinary";

async function uploadToCloudinary(file: File, folder: string) {
  const buffer = Buffer.from(await file.arrayBuffer());
  const base64 = `data:${file.type};base64,${buffer.toString("base64")}`;
  const uploadRes = await cloudinary.uploader.upload(base64, {
    folder,
    resource_type: "image",
  });

  return uploadRes.secure_url;
}

export async function POST(req: Request) {
  try {
    await ensureDb();
    const formData = await req.formData();

    const recognizeData: any = {
      maintitle: formData.get("maintitle"),
      subtitle: formData.get("subtitle"),
      logo: [],
      title: formData.get("title"),
      description: formData.get("description"),
      button: formData.get("button"),
      buttonlink: formData.get("buttonlink"),
      certificate: "",
      // seal: "",
      bgimage: "",
      cards: [],
      otherrecognizetitle: formData.get("otherrecognizetitle"),
      companylogos: [],
    };

    // === Logos ===
    for (let i = 0; ; i++) {
      const key = `logo[${i}].logo`;
      if (!formData.has(key)) break;

      const file = formData.get(key) as File;
      const url = file?.size ? await uploadToCloudinary(file, "recognize") : "";
      recognizeData.logo.push({ logo: url });
    }

    // === Cards ===
    for (let i = 0; ; i++) {
      const titleKey = `cards[${i}].title`;
      if (!formData.has(titleKey)) break;

      const iconFile = formData.get(`cards[${i}].icon`) as File;
      const iconUrl = iconFile?.size ? await uploadToCloudinary(iconFile, "recognize") : "";

      recognizeData.cards.push({
        icon: iconUrl,
        title: formData.get(titleKey),
        description: formData.get(`cards[${i}].description`) || "",
        bgcolor: formData.get(`cards[${i}].bgcolor`) || "",
      });
    }

    // === Company Logos ===
    for (let i = 0; ; i++) {
      const key = `companylogos[${i}].logo`;
      if (!formData.has(key)) break;

      const file = formData.get(key) as File;
      const url = file?.size ? await uploadToCloudinary(file, "recognize") : "";
      recognizeData.companylogos.push({ logo: url });
    }

    // === Certificate, Seal, Background ===
    const certificateFile = formData.get("certificate") as File;
    if (certificateFile?.size) recognizeData.certificate = await uploadToCloudinary(certificateFile, "recognize");

    // const sealFile = formData.get("seal") as File;
    // if (sealFile?.size) recognizeData.seal = await uploadToCloudinary(sealFile, "recognize");

    const bgFile = formData.get("bgimage") as File;
    if (bgFile?.size) recognizeData.bgimage = await uploadToCloudinary(bgFile, "recognize");

    const recognize = await Recognize.create(recognizeData);
    return NextResponse.json({ success: true, recognize });
  } catch (error: any) {
    console.error("Error saving recognize:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}


export async function GET(req: NextRequest) {
  try {
    await ensureDb();

    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "10");
    const search = url.searchParams.get("search") || "";
    const skip = (page - 1) * limit;

    let query: any = {};
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { maintitle: { $regex: search, $options: "i" } },
      ];
    }

    const total = await Recognize.countDocuments(query);
    const recognizes = await Recognize.find(query).lean()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return NextResponse.json(
      {
        success: true,
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        data: recognizes,
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
