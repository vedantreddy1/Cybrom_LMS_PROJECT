import { NextRequest, NextResponse } from "next/server";
import Recognize from "@/models/recognised";
import { ensureDb } from "@/lib/api/db";
import cloudinary from "@/lib/cloudinary";

export async function GET(req: NextRequest, context: any) {
  const { id } = await context.params;
  await ensureDb();
  try {
    const recognize = await Recognize.findById(id).lean();
    if (!recognize) {
      return NextResponse.json({ success: false, error: "Recognize not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: recognize });
  } catch (error: any) {
    console.error("GET recognize error:", error);
    return NextResponse.json({ success: false, error: "Recognize not found" }, { status: 404 });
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

// Helper to delete Cloudinary file from URL
async function deleteFromCloudinary(url: string) {
  try {
    if (!url) return;
    const parts = url.split("/");
    const fileName = parts.pop()?.split(".")[0]; // remove extension
    const folder = parts.slice(-1)[0]; // folder name (recognize)
    if (fileName) {
      await cloudinary.uploader.destroy(`recognize/${fileName}`);
    }
  } catch (err) {
    console.error("❌ Failed to delete old image:", err);
  }
}
export async function PATCH(req: NextRequest, context: any) {
  try {
    await ensureDb();
    const formData = await req.formData();

    const { id } = await context.params;
    if (!id) {
      return NextResponse.json(
        { success: false, error: "Missing ID" },
        { status: 400 }
      );
    }

    const recognize: any = await Recognize.findById(id);
    if (!recognize) {
      return NextResponse.json(
        { success: false, error: "Not found" },
        { status: 404 }
      );
    }

    // === SIMPLE FIELDS ===
    recognize.highlightWord = formData.get("highlightWord") || recognize.highlightWord;
    recognize.maintitle = formData.get("maintitle") || recognize.maintitle;
    recognize.subtitle = formData.get("subtitle") || recognize.subtitle;
    recognize.title = formData.get("title") || recognize.title;
    recognize.description = formData.get("description") || recognize.description;
    recognize.button = formData.get("button") || recognize.button;
    recognize.buttonlink = formData.get("buttonlink") || recognize.buttonlink;
    recognize.otherrecognizetitle =
      formData.get("otherrecognizetitle") || recognize.otherrecognizetitle;

   // === LOGOS (Add, Keep, Delete) ===
const updatedLogos: { logo: string }[] = [];

for (let i = 0; ; i++) {
  const key = `logo[${i}].logo`;
  const deletedKey = `logo[${i}].deleted`;

  // If no more indexes exist → stop loop
  if (!formData.has(key) && !formData.has(deletedKey)) break;

  const fileOrUrl = formData.get(key);
  const isDeleted = formData.get(deletedKey) === "true";

  // --- CASE 1: User deleted this logo
  if (isDeleted) {
    if (recognize.logo[i]?.logo) {
      await deleteFromCloudinary(recognize.logo[i].logo);
    }
    continue; // Don't include in updated list
  }

  // --- CASE 2: File uploaded (replace old)
  if (fileOrUrl instanceof File && fileOrUrl.size > 0) {
    // delete old cloudinary image
    if (recognize.logo[i]?.logo) {
      await deleteFromCloudinary(recognize.logo[i].logo);
    }

    const newUrl = await uploadToCloudinary(fileOrUrl, "recognize");
    updatedLogos.push({ logo: newUrl });
    continue;
  }

  // --- CASE 3: Keep old URL
  if (typeof fileOrUrl === "string" && fileOrUrl !== "") {
    updatedLogos.push({ logo: fileOrUrl });
  }
}

recognize.logo = updatedLogos;


    // === CARDS ===
    const newCards: any[] = [];
    for (let i = 0; ; i++) {
      const titleKey = `cards[${i}].title`;
      if (!formData.has(titleKey)) break;

      const iconFile = formData.get(`cards[${i}].icon`) as File;
      let iconUrl = "";

      if (iconFile?.size) {
        if (recognize.cards[i]?.icon) {
          await deleteFromCloudinary(recognize.cards[i].icon);
        }
        iconUrl = await uploadToCloudinary(iconFile, "recognize");
      }

      newCards.push({
        icon: iconUrl || recognize.cards[i]?.icon,
        title: formData.get(titleKey)?.toString() || recognize.cards[i]?.title,
        description:
          formData.get(`cards[${i}].description`)?.toString() ||
          recognize.cards[i]?.description,
        bgcolor:
          formData.get(`cards[${i}].bgcolor`)?.toString() ||
          recognize.cards[i]?.bgcolor,
      });
    }
    if (newCards.length > 0) recognize.cards = newCards;

    // ======================================================
    // 🚀 UPDATED COMPANY LOGOS — supports DELETE + UPDATE + KEEP
    // ======================================================

    const updatedCompanyLogos: { logo: string }[] = [];

    for (let i = 0; ; i++) {
      const key = `companylogos[${i}].logo`;
      if (!formData.has(key)) break;

      const value = formData.get(key);

      // 1️⃣ Delete (empty string)
      if (value === "") {
        if (recognize.companylogos[i]?.logo) {
          await deleteFromCloudinary(recognize.companylogos[i].logo);
        }
        continue; // skip — do not push
      }

      // 2️⃣ New File uploaded
      if (value instanceof File && value.size > 0) {
        if (recognize.companylogos[i]?.logo) {
          await deleteFromCloudinary(recognize.companylogos[i].logo);
        }
        const newUrl = await uploadToCloudinary(value, "recognize");
        updatedCompanyLogos.push({ logo: newUrl });
        continue;
      }

      // 3️⃣ Keep old URL
      if (typeof value === "string" && value.trim() !== "") {
        updatedCompanyLogos.push({ logo: value });
      }
    }

    recognize.companylogos = updatedCompanyLogos;

    // === CERTIFICATE ===
    const certificateFile = formData.get("certificate") as File;
    if (certificateFile?.size) {
      if (recognize.certificate) await deleteFromCloudinary(recognize.certificate);
      recognize.certificate = await uploadToCloudinary(certificateFile, "recognize");
    }

    // === SEAL ===
    // const sealFile = formData.get("seal") as File;
    // if (sealFile?.size) {
    //   if (recognize.seal) await deleteFromCloudinary(recognize.seal);
    //   recognize.seal = await uploadToCloudinary(sealFile, "recognize");
    // }

    // === BACKGROUND IMAGE ===
    const bgFile = formData.get("bgimage") as File;
    if (bgFile?.size) {
      if (recognize.bgimage) await deleteFromCloudinary(recognize.bgimage);
      recognize.bgimage = await uploadToCloudinary(bgFile, "recognize");
    }

    await recognize.save();

    return NextResponse.json({ success: true, recognize });
  } catch (error: any) {
    console.error("PATCH recognize error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Update failed" },
      { status: 500 }
    );
  }
}


export async function DELETE(req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;

  try {
    // Find recognised first
    const recognised = await Recognize.findById(id);
    if (!recognised) {
      return NextResponse.json(
        { error: "Recognize not found" },
        { status: 404 }
      );
    }

    // Helper to extract Cloudinary public ID and delete
    const deleteFromCloudinary = async (url: string) => {
      if (!url) return;
      try {
        const parts = url.split("/");
        const filename = parts.pop()?.split(".")[0]; // e.g., "abc123"
        if (filename) {
          await cloudinary.uploader.destroy(`recognize/${filename}`);
        }
      } catch (err) {
        console.error("Failed to delete image:", err);
      }
    };

    // Delete logos
    if (recognised.logo) {
      for (const l of recognised.logo) {
        await deleteFromCloudinary(l.logo);
      }
    }

    // Delete certificate, seal, bgimage
    await deleteFromCloudinary(recognised.certificate);
    await deleteFromCloudinary(recognised.seal);
    await deleteFromCloudinary(recognised.bgimage);

    // Delete cards icons
    if (recognised.cards) {
      for (const card of recognised.cards) {
        await deleteFromCloudinary(card.icon);
      }
    }

    // Delete company logos
    if (recognised.companylogos) {
      for (const c of recognised.companylogos) {
        await deleteFromCloudinary(c.logo);
      }
    }

    // Finally delete the document
    await Recognize.findByIdAndDelete(id);

    return NextResponse.json(
      { message: "Recognize deleted successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("DELETE recognize error:", error);
    return NextResponse.json({ success: false, error: error.message || "Delete failed" }, { status: 500 });
  }
}
