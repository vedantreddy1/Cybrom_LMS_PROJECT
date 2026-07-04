import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Certificate from "@/models/certificate";
import cloudinary from "@/lib/cloudinary";


export async function DELETE(req: NextRequest, context: any) {
  try {
    await ensureDb();
    const { id } = await context.params;

    const cert = await Certificate.findById(id);
    if (!cert) {
      return NextResponse.json(
        { error: "Certificate not found" },
        { status: 404 }
      );
    }

    // Extract Cloudinary public_id from stored URL
    if (cert.certificate) {
      const publicId = cert.certificate.split("/").pop()?.split(".")[0]; // assumes standard Cloudinary URL
      if (publicId) {
        await cloudinary.uploader.destroy(`certificates/${publicId}`);
      }
    }
    if (cert.logo) {
      const publicId = cert.logo.split("/").pop()?.split(".")[0]; // assumes standard Cloudinary URL
      if (publicId) {
        await cloudinary.uploader.destroy(`certificates/${publicId}`);
      }
    }

    await Certificate.findByIdAndDelete(id);

    return NextResponse.json(
      { message: "Certificate deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting certificate:", error);
    return NextResponse.json(
      { error: "Failed to delete certificate" },
      { status: 500 }
    );
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function PATCH(req: NextRequest, context: any) {
  try {
    await ensureDb();
    const { id } = await context.params;
    const cert = await Certificate.findById(id);
    if (!cert) {
      return NextResponse.json({ error: "Certificate not found" }, { status: 404 });
    }

    const formData = await req.formData();
    const tabtitle = formData.get("tabtitle") as string;
    const subtitle = formData.get("subtitle") as string;
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const certificateFile = formData.get("certificate") as File | null;
    const logoFile = formData.get("logo") as File | null;

    // --- Handle Certificate ---
    let certificateUrl = cert.certificate;
    if (certificateFile) {
      if (cert.certificate) {
        const oldPublicId = cert.certificate.split("/").pop()?.split(".")[0];
        if (oldPublicId) await cloudinary.uploader.destroy(`certificates/${oldPublicId}`);
      }

      const arrayBuffer = await certificateFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const uploadRes: any = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder: "certificates" }, (err, result) => {
          if (err) reject(err);
          else resolve(result);
        });
        stream.end(buffer);
      });

      certificateUrl = uploadRes.secure_url;
    }

    // --- Handle Logo ---
    let logoUrl = cert.logo;
    if (logoFile) {
      if (cert.logo) {
        const oldPublicId = cert.logo.split("/").pop()?.split(".")[0];
        if (oldPublicId) await cloudinary.uploader.destroy(`certificates/${oldPublicId}`);
      }

      const arrayBuffer = await logoFile.arrayBuffer(); // ✅ use logoFile here
      const buffer = Buffer.from(arrayBuffer);

      const uploadRes: any = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder: "certificates" }, (err, result) => {
          if (err) reject(err);
          else resolve(result);
        });
        stream.end(buffer);
      });

      logoUrl = uploadRes.secure_url;
    }

    // --- Update MongoDB document ---
    const updatedCert = await Certificate.findByIdAndUpdate(
      id,
      {
        tabtitle,
        subtitle,
        title,
        description,
        certificate: certificateUrl,
        logo: logoUrl,
      },
      { new: true }
    );

    return NextResponse.json({ data: updatedCert, message: "Certificate updated successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error updating certificate:", error);
    return NextResponse.json({ error: "Failed to update certificate" }, { status: 500 });
  }
}


export async function GET(req: NextRequest, context: any) {
  try {
    await ensureDb();
    const { id } = await context.params;
    const cert = await Certificate.findById(id);
    if (!cert) {
      return NextResponse.json(
        { error: "Certificate not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(cert, { status: 200 });
  } catch (error) {
    console.error("Error fetching certificate:", error);
    return NextResponse.json(
      { error: "Failed to fetch certificate" },
      { status: 500 }
    );
  }
}


// search
export async function POST(req: NextRequest, context: any) {
  await ensureDb();

  try {
    const { id: query } = await context.params;
    let testimonials;

    if (query) {
      testimonials = await Certificate.find({
        $or: [
          { title: { $regex: query, $options: "i" } },
          { description: { $regex: query, $options: "i" } },
          { subtitle: { $regex: query, $options: "i" } },
          { tabtitle: { $regex: query, $options: "i" } },
        ],
      });
    } else {
      testimonials = await Certificate.find({});
    }

    return NextResponse.json({ data: testimonials });
  } catch (err: any) {
    console.error("❌ Search error:", err.message);
    return NextResponse.json(
      { error: "Failed to search testimonials" },
      { status: 400 }
    );
  }
}