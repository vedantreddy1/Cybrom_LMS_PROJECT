import { NextRequest, NextResponse } from 'next/server';
import { ensureDb } from "@/lib/api/db";
import AddmissionProcess from '@/models/secondpage/admissionProcess';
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
    const heading = formData.get('heading') as string;
    const title = formData.get('title') as string
    const buttontext = formData.get('buttontext') as string;
    const buttonlink = formData.get('buttonlink') as string;

    // Upload main image and background
    const bgimage = formData.get('bgimage') as File;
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

    // Final data object to save
    const data = {
      heading,
      title,
      buttontext,
      buttonlink,
      bgimage: bgImageUrl,
      companylogo: companyLogos,
      alumni: alumniEntries,
      cards: cardsEntries
    };

    // Save to DB
    const newEntry = await AddmissionProcess.create(data);

    return NextResponse.json({ data: newEntry }, { status: 200 });

  } catch (error) {
    console.error('Error uploading to Cloudinary:', error);
    return NextResponse.json({ error: 'Failed to upload images or save data' }, { status: 500 });
  }
}



export async function GET(req: NextRequest) {
  await ensureDb();
  const { searchParams } = new URL(req.url);
  const search = (searchParams.get("search") || "").trim();
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "10", 10);
  const skip = (page - 1) * limit;
  const filter = search
    ? {
        $or: [
          { heading: { $regex: search, $options: "i" } },
          { title: { $regex: search, $options: "i" } },
          { buttontext: { $regex: search, $options: "i" } },
          { buttonlink: { $regex: search, $options: "i" } },
        ],
      }
    : {};

  try {
    const [alumniData, total] = await Promise.all([
      AddmissionProcess.find(filter).skip(skip).limit(limit),
      AddmissionProcess.countDocuments(filter),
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