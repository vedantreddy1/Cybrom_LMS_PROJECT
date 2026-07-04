// app/api/courses/route.js
import { NextResponse, NextRequest } from "next/server";
import { ensureDb } from "@/lib/api/db";
import hiringCompanies from "@/models/hiring-companies";
// import { v2 as cloudinary } from "cloudinary";
import cloudinary from "@/lib/cloudinary";

// GET all courses
export async function GET(req: Request) {
  try {
    await ensureDb();

    const { searchParams } = new URL(req.url);

    // Read query params
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    const skip = (page - 1) * limit;

    // Get total count
    const total = await hiringCompanies.countDocuments();

    // Fetch paginated data
    const companies = await hiringCompanies
      .find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }); // latest first

    return NextResponse.json({
      success: true,
      data: companies,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1,
      },
    });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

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
    
    const courseData: any = {
      slug: formData.get("slug"),
      title1: formData.get("title1"),
      title2: formData.get("title2"),
      title: formData.get("title"),
      description: formData.get("description"),
      placementpartnertitle: formData.get("placementpartnertitle"),
      annualSalaries: [],
      inDemandRoles: [],
      placementPartners: [],
    };

    // === Annual Salaries ===
    for (let i = 0; ; i++) {
      if (!formData.get(`annualSalaries[${i}][averageLPA]`)) break;

      let logoUrl = "";
      const logo = formData.get(`annualSalaries[${i}][logo]`) as File;
      if (logo && logo.size > 0) {
        logoUrl = await uploadToCloudinary(logo, "courses/salaries");
      }

      courseData.annualSalaries.push({
        averageLPA:formData.get(`annualSalaries[${i}][averageLPA]`),
        description: formData.get(`annualSalaries[${i}][description]`),
        bgcolor: formData.get(`annualSalaries[${i}][bgcolor]`),
        logo: logoUrl,
      });
    }

    // === In-Demand Roles ===
    // === In-Demand Roles ===
    for (let i = 0; ; i++) {
      if (!formData.get(`inDemandRoles[${i}][progressTitle]`)) break; // ✅ safe break condition

      let logoUrl = "";
      const logo = formData.get(`inDemandRoles[${i}][logo]`) as File;
      if (logo && logo.size > 0) {
        logoUrl = await uploadToCloudinary(logo, "courses/roles");
      }

      courseData.inDemandRoles.push({
        bgcolor: formData.get(`inDemandRoles[${i}][bgcolor]`),
        progressTitle: formData.get(`inDemandRoles[${i}][progressTitle]`),
        progress: Number(formData.get(`inDemandRoles[${i}][progress]`) || 0),
        logo: logoUrl,
      });
    }

    // === Placement Partners ===
    for (let i = 0; ; i++) {
      if (!formData.get(`placementPartners[${i}][name]`)) break;

      let logoUrl = "";
      const logo = formData.get(`placementPartners[${i}][logo]`) as File;
      if (logo && logo.size > 0) {
        logoUrl = await uploadToCloudinary(logo, "courses/partners");
      }

      courseData.placementPartners.push({
        name: formData.get(`placementPartners[${i}][name]`),
        logo: logoUrl,
      });
    }

    // Save in DB
    const course = await hiringCompanies.create(courseData);
    return NextResponse.json({ success: true, course });
  } catch (error: any) {
    console.error("Error saving course:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
