import { NextRequest, NextResponse } from "next/server";
import AddmissionProcess from "@/models/secondpage/admissionProcess";
import cloudinary from "@/lib/cloudinary";
import { ensureDb } from "@/lib/api/db";
// get cloudinary id
function getCloudinaryPublicId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const parts = parsed.pathname.split("/upload/");
    if (parts.length < 2) return null;

    const afterUpload = parts[1]; // e.g. "v1681234/alumni/image-name.jpg"
    const segments = afterUpload.split("/");

    // Remove version number (e.g., v1681234)
    if (segments[0].startsWith("v")) segments.shift();

    const last = segments.pop();
    if (!last) return null;

    const nameWithoutExt = last.split(".")[0];
    return segments.length > 0
      ? `${segments.join("/")}/${nameWithoutExt}`
      : nameWithoutExt;
  } catch (err) {
    console.error("Invalid Cloudinary URL:", url);
    return null;
  }
}

// Helper: Upload file to Cloudinary
const uploadToCloudinary = async (file: File, folder = "alumni") => {
  const buffer = Buffer.from(await file.arrayBuffer());
  const base64 = buffer.toString("base64");
  const dataUri = `data:${file.type};base64,${base64}`;
  const res = await cloudinary.uploader.upload(dataUri, { folder });
  return res.secure_url;
};

// Helper: Extract publicId from Cloudinary URL
const getPublicId = (url: string) => {
  if (!url) return null;
  const parts = url.split("/");
  const filename = parts[parts.length - 1]; // e.g. "xyz123.png"
  const [publicId] = filename.split("."); // remove extension
  const folder = parts.slice(parts.length - 2, parts.length - 1)[0]; // folder name
  return `${folder}/${publicId}`;
};

export async function PATCH(req: NextRequest, context: any) {
  const formData = await req.formData();

  try {
    await ensureDb();
    const { id } = await context.params;

    // Find existing doc
    const existing = await AddmissionProcess.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Alumni not found" }, { status: 404 });
    }

    // Basic fields
    const heading = formData.get("heading") as string;
    const title = formData.get("title") as string;
    const buttontext = formData.get("buttontext") as string;
    const buttonlink = formData.get("buttonlink") as string;

    // --- Background Image ---
    let bgImageUrl = existing.bgimage;
    const bgimage = formData.get("bgimage") as File | null;
    if (bgimage && bgimage.size > 0) {
      const oldPublicId = getPublicId(existing.bgimage);
      if (oldPublicId) await cloudinary.uploader.destroy(oldPublicId); // delete old bgimage
      bgImageUrl = await uploadToCloudinary(bgimage, "alumni");
    }

    // --- Company Logos ---
    const companyLogos: string[] = [];
    for (let i = 0; ; i++) {
      const file = formData.get(`companylogo[${i}]`) as File | null;
      if (!file) break;

      if (file.size > 0) {
        // Delete old if index exists
        if (existing.companylogo?.[i]) {
          const oldPublicId = getPublicId(existing.companylogo[i]);
          if (oldPublicId) await cloudinary.uploader.destroy(oldPublicId);
        }
        const logoUrl = await uploadToCloudinary(file, "company_logos");
        companyLogos.push(logoUrl);
      }
    }

    // --- Alumni Entries ---
    const alumniEntries: {
      logo: string;
      title: string;
      description: string;
    }[] = [];
    for (let i = 0; ; i++) {
      const logo = formData.get(`alumni[${i}][logo]`) as File | null;
      const title = formData.get(`alumni[${i}][title]`) as string | null;
      const description = formData.get(`alumni[${i}][description]`) as
        | string
        | null;

      if (!title || !description) break;

      let logoUrl = existing.alumni?.[i]?.logo || "";
      if (logo && logo.size > 0) {
        if (logoUrl) {
          const oldPublicId = getPublicId(logoUrl);
          if (oldPublicId) await cloudinary.uploader.destroy(oldPublicId);
        }
        logoUrl = await uploadToCloudinary(logo, "alumni_logos");
      }

      alumniEntries.push({
        logo: logoUrl,
        title,
        description,
      });
    }

    // Cards entries
    const cardsEntries = [];
    for (let i = 0; ; i++) {
      const bgcolor = formData.get(`cards[${i}][bgcolor]`) as string;
      const title = formData.get(`cards[${i}][title]`) as string;
      const description = formData.get(`cards[${i}][description]`) as string;

      if (!title || !description) break;

      cardsEntries.push({
        bgcolor,
        title,
        description,
      });
    }

    // Update fields
    existing.heading = heading || existing.heading;
    existing.buttontext = buttontext || existing.buttontext;
    existing.buttonlink = buttonlink || existing.buttonlink;
    existing.bgimage = bgImageUrl;

    if (companyLogos.length > 0) {
      existing.companylogo = companyLogos;
    }

    if (alumniEntries.length > 0) {
      existing.alumni = alumniEntries;
    }

    if (cardsEntries.length > 0) {
      existing.cards = cardsEntries;
    }

    // Save updated
    await existing.save();

    return NextResponse.json({ data: existing }, { status: 200 });
  } catch (error) {
    console.error("Error updating Alumni:", error);
    return NextResponse.json(
      { error: "Failed to update alumni" },
      { status: 500 }
    );
  }
}

// delete Alumni
export async function DELETE(req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;

  try {
    const record = await AddmissionProcess.findById(id);

    if (!record) {
      return NextResponse.json(
        { success: false, message: "Alumni not found" },
        { status: 404 }
      );
    }

    // Helper to delete from Cloudinary
    const deleteFromCloudinary = async (url?: string, label?: string) => {
      if (!url) return;

      const publicId = getCloudinaryPublicId(url);
      if (!publicId) {
        console.warn(`⚠️ Could not extract public_id for ${label}:`, url);
        return;
      }

      try {
        const res = await cloudinary.uploader.destroy(publicId);
      
      } catch (error) {
        console.error(`❌ Failed to delete ${label} (${publicId})`, error);
      }
    };

    // Delete main image and background image
    await deleteFromCloudinary(record.image, "main image");
    await deleteFromCloudinary(record.bgimage, "background image");

    // Delete company logos
    for (const logoUrl of record.companylogo || []) {
      await deleteFromCloudinary(logoUrl, "company logo");
    }

    // Delete alumni logos
    for (const alumni of record.alumni || []) {
      await deleteFromCloudinary(alumni.logo, "alumni logo");
    }

    // Delete document from DB
    await AddmissionProcess.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Admission Process deleted successfully",
    });
  } catch (err) {
    console.error("Server error:", err);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

// get by id
export async function GET(req: NextRequest, context: any) {
  const { id } = await context.params;
  await ensureDb();

  try {
    const record = await AddmissionProcess.findById(id);

    if (!record) {
      return NextResponse.json(
        { success: false, message: "Alumni not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: record });
  } catch (error) {
    console.error("Fetch error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

// Search Alumni
export async function POST(req: NextRequest, context: any) {
  await ensureDb();

  try {
    const { id: query } = await context.params;
    let faqs;
    if (query) {
      faqs = await AddmissionProcess.find({
        $or: [
          { heading: { $regex: query, $options: "i" } },
          { "alumni.title": { $regex: query, $options: "i" } },
          { "alumni.description": { $regex: query, $options: "i" } },
          { slug: { $regex: query, $options: "i" } },
        ],
      });
    } else {
      faqs = await AddmissionProcess.find({});
    }

    return NextResponse.json({ data: faqs });
  } catch (err) {
    console.error("Search error:", err);
    return NextResponse.json(
      { error: "Failed to search FAQs" },
      { status: 400 }
    );
  }
}
