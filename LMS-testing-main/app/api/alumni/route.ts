import { NextRequest, NextResponse } from 'next/server';
import { ensureDb } from "@/lib/api/db";
import Alumni from '@/models/alumni';
import cloudinary from '@/lib/cloudinary';

export async function POST(req: NextRequest) {
  const formData = await req.formData();

  try {
    await ensureDb();

    // Helper: Upload file to Cloudinary
    const uploadToCloudinary = async (file: File, folder = 'alumni') => {
      const buffer = Buffer.from(await file.arrayBuffer());
      const base64 = buffer.toString('base64');
      const dataUri = `data:${file.type};base64,${base64}`;

      const res = await cloudinary.uploader.upload(dataUri, {
        folder,
      });

      return res.secure_url;
    };

    // Basic fields
    const slug = formData.get('slug') as string;
    const heading = formData.get('heading') as string;
    const buttontext = formData.get('buttontext') as string;
    const buttonlink = formData.get('buttonlink') as string;

    // Upload main image and background
    const image = formData.get('image') as File;
    const bgimage = formData.get('bgimage') as File;
    const imageUrl = await uploadToCloudinary(image);
    const bgImageUrl = await uploadToCloudinary(bgimage);

    // Company logos
    const companyLogos: string[] = [];
    for (let i = 0; ; i++) {
      const file = formData.get(`companylogo[${i}]`) as File;
      if (!file) break;
      const logoUrl = await uploadToCloudinary(file, 'company_logos');
      companyLogos.push(logoUrl);
    }

    // Alumni entries
    const alumniEntries = [];
    for (let i = 0; ; i++) {
      const logo = formData.get(`alumni[${i}][logo]`) as File;
      const title = formData.get(`alumni[${i}][title]`) as string;
      const description = formData.get(`alumni[${i}][description]`) as string;

      if (!logo || !title || !description) break;

      const logoUrl = await uploadToCloudinary(logo, 'alumni_logos');

      alumniEntries.push({
        logo: logoUrl,
        title,
        description,
      });
    }

    // Final data object to save
    const data = {
      slug,
      heading,
      buttontext,
      buttonlink,
      image: imageUrl,
      bgimage: bgImageUrl,
      companylogo: companyLogos,
      alumni: alumniEntries,
    };

    // Save to DB
    const newEntry = await Alumni.create(data);

    return NextResponse.json({ data: newEntry }, { status: 200 });

  } catch (error) {
    console.error('Error uploading to Cloudinary:', error);
    return NextResponse.json({ error: 'Failed to upload images or save data' }, { status: 500 });
  }
}



export async function GET(req: NextRequest) {
  await ensureDb();
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "10", 10);
  const skip = (page - 1) * limit;

  try {
    const [alumniData, total] = await Promise.all([
      Alumni.find().skip(skip).limit(limit),
      Alumni.countDocuments()
    ]);
    return NextResponse.json({
      data: alumniData,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch Alumni" }, { status: 500 });
  }
}