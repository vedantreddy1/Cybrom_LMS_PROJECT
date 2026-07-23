import { NextResponse, NextRequest } from "next/server";
import { ensureDb } from "@/lib/api/db";
import hiringCompanies from "@/models/hiring-companies";
import cloudinary from "@/lib/cloudinary";

// ✅ upload helper
async function uploadToCloudinary(file: File, folder: string) {
  const buffer = Buffer.from(await file.arrayBuffer());
  const base64 = `data:${file.type};base64,${buffer.toString("base64")}`;
  const uploadRes = await cloudinary.uploader.upload(base64, {
    folder,
    resource_type: "image",
  });
  return uploadRes.secure_url;
}

// ✅ extract Cloudinary public ID for deletion
function getCloudinaryPublicId(url: string): string | null {
  try {
    const urlParts = url.split("/");
    const uploadIndex = urlParts.findIndex((part) => part === "upload");
    if (uploadIndex === -1 || uploadIndex >= urlParts.length - 1) return null;

    const pathAfterUpload = urlParts.slice(uploadIndex + 1);
    const pathWithoutVersion = pathAfterUpload[0].match(/^v\d+$/)
      ? pathAfterUpload.slice(1)
      : pathAfterUpload;

    if (pathWithoutVersion.length === 0) return null;

    const lastPart = pathWithoutVersion[pathWithoutVersion.length - 1];
    const filenameWithoutExt = lastPart.split(".")[0];

    if (pathWithoutVersion.length > 1) {
      const folders = pathWithoutVersion.slice(0, -1);
      return `${folders.join("/")}/${filenameWithoutExt}`;
    } else {
      return filenameWithoutExt;
    }
  } catch {
    return null;
  }
}

/**
 * DELETE course + Cloudinary images
 */
export async function DELETE(req: NextRequest, context: any) {
  try {
    await ensureDb();
    const { id } = await context.params;


    const course = await hiringCompanies.findById(id);
    if (!course) {
      return NextResponse.json(
        { success: false, message: "Course not found" },
        { status: 404 }
      );
    }

    // ✅ Collect all possible image URLs
    const imageUrls: string[] = [];

    course.annualSalaries?.forEach(
      (s: any) => s.logo && imageUrls.push(s.logo)
    );
    course.inDemandRoles?.forEach((r: any) => r.logo && imageUrls.push(r.logo));
    course.placementPartners?.forEach(
      (p: any) => p.logo && imageUrls.push(p.logo)
    );

    // ✅ Delete all from Cloudinary
    for (const url of imageUrls) {
      const publicId = getCloudinaryPublicId(url);
      if (publicId) {
        await cloudinary.uploader.destroy(publicId);
      }
    }

    // ✅ Finally delete from DB
    await hiringCompanies.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Course and images deleted",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

/**
 * PATCH update course + delete old images when replaced
 */
export async function PATCH(req: Request, context: any) {
  try {
    await ensureDb();
    const { id } = await context.params;


    const existing = await hiringCompanies.findById(id);
    if (!existing) {
      return NextResponse.json(
        { success: false, message: "Course not found" },
        { status: 404 }
      );
    }

    const formData = await req.formData();
    const updateData: any = {};

    if (formData.get("title1")) updateData.title1 = formData.get("title1");
        if (formData.get("highlightWord")) updateData.highlightWord = formData.get("highlightWord");

    
    if (formData.get("title2")) updateData.title2 = formData.get("title2");
    if (formData.get("title")) updateData.title = formData.get("title");
    if (formData.get("description")) updateData.description = formData.get("description");

    // ✅ annualSalaries
    if (formData.get("annualSalaries[0][averageLPA]")) {
      updateData.annualSalaries = [];
      for (let i = 0; ; i++) {
        if (!formData.get(`annualSalaries[${i}][averageLPA]`)) break;

        let logoUrl = "";
        const newLogo = formData.get(`annualSalaries[${i}][logo]`) as File;

        if (newLogo && newLogo.size > 0) {
          // delete old if exists
          const oldLogo = existing.annualSalaries?.[i]?.logo;
          if (oldLogo) {
            const publicId = getCloudinaryPublicId(oldLogo);
            if (publicId) await cloudinary.uploader.destroy(publicId);
          }
          logoUrl = await uploadToCloudinary(newLogo, "courses/salaries");
        } else {
          logoUrl = existing.annualSalaries?.[i]?.logo || "";
        }

        updateData.annualSalaries.push({
          averageLPA: formData.get(`annualSalaries[${i}][averageLPA]`),
          description: formData.get(`annualSalaries[${i}][description]`),
          bgcolor: formData.get(`annualSalaries[${i}][bgcolor]`),
          ...(logoUrl ? { logo: logoUrl } : {}),
        });
      }
    }

    // ✅ inDemandRoles
    if (formData.get("inDemandRoles[0][progressTitle]")) {
      updateData.inDemandRoles = [];
      for (let i = 0; ; i++) {
        if (!formData.get(`inDemandRoles[${i}][progressTitle]`)) break;

        let logoUrl = "";
        const newLogo = formData.get(`inDemandRoles[${i}][logo]`) as File;

        if (newLogo && newLogo.size > 0) {
          const oldLogo = existing.inDemandRoles?.[i]?.logo;
          if (oldLogo) {
            const publicId = getCloudinaryPublicId(oldLogo);
            if (publicId) await cloudinary.uploader.destroy(publicId);
          }
          logoUrl = await uploadToCloudinary(newLogo, "courses/roles");
        } else {
          logoUrl = existing.inDemandRoles?.[i]?.logo || "";
        }

        updateData.inDemandRoles.push({
          bgcolor: formData.get(`inDemandRoles[${i}][bgcolor]`),
          progressTitle: formData.get(`inDemandRoles[${i}][progressTitle]`),
          progress: Number(formData.get(`inDemandRoles[${i}][progress]`)),
          ...(logoUrl ? { logo: logoUrl } : {}),
        });
      }
    }

    // ✅ placementPartners
    if (formData.get("placementPartners[0][name]")) {
      updateData.placementPartners = [];
      for (let i = 0; ; i++) {
        if (!formData.get(`placementPartners[${i}][name]`)) break;

        let logoUrl = "";
        const newLogo = formData.get(`placementPartners[${i}][logo]`) as File;

        if (newLogo && newLogo.size > 0) {
          const oldLogo = existing.placementPartners?.[i]?.logo;
          if (oldLogo) {
            const publicId = getCloudinaryPublicId(oldLogo);
            if (publicId) await cloudinary.uploader.destroy(publicId);
          }
          logoUrl = await uploadToCloudinary(newLogo, "courses/partners");
        } else {
          logoUrl = existing.placementPartners?.[i]?.logo || "";
        }

        updateData.placementPartners.push({
          name: formData.get(`placementPartners[${i}][name]`),
          ...(logoUrl ? { logo: logoUrl } : {}),
        });
      }
    }

    const updated = await hiringCompanies.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    return NextResponse.json({ success: true, course: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

/**
 * GET one course
 */

export async function POST(req: NextRequest, context: any) {
  try {
    await ensureDb();
    const { id: query } = await context.params;


    // If empty query, return all
    if (!query) {
      const allCompanies = await hiringCompanies.find();
      return NextResponse.json(allCompanies);
    } 

    // Case-insensitive search on slug, title1, or title2
    const companies = await hiringCompanies.find({
      $or: [
        { slug: { $regex: query, $options: "i" } },
        { title1: { $regex: query, $options: "i" } },
        { highlightWord: { $regex: query, $options: "i" } },

        { title2: { $regex: query, $options: "i" } },
        { "placementPartners.name": { $regex: query, $options: "i" } },
      ],
    });

    return NextResponse.json(companies);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// find by id
export async function GET(_: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;

  const course = await hiringCompanies.findById(id);
  if (!course) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(course);
}
