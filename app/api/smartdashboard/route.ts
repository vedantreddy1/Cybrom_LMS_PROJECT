import { NextRequest, NextResponse } from 'next/server';
import SmartDashboard from '@/models/smartdashboard';
import { ensureDb } from "@/lib/api/db";
import cloudinary from '@/lib/cloudinary';

export const config = { api: { bodyParser: false } };

export async function POST(req: NextRequest) {
  await ensureDb();

  try {
    const formData = await req.formData();
    const slug = formData.get('slug')?.toString() || '';
    const title = formData.get('title')?.toString() || '';
    const description = formData.get('description')?.toString() || '';

    // Dynamically extract contents from formData
    const contents: any[] = [];
    const contentIndexes = new Set<number>();

    // Collect all content indices
    for (const key of formData.keys()) {
      const match = key.match(/contents\[(\d+)\]\[title\]/);
      if (match) contentIndexes.add(Number(match[1]));
    }

    for (const index of Array.from(contentIndexes).sort()) {
      const contentTitle = formData.get(`contents[${index}][title]`)?.toString() || '';
      const contentDesc = formData.get(`contents[${index}][description]`)?.toString() || '';
      const file = formData.get(`contents[${index}][image]`) as any;

      let imageUrl = '';
      if (file) {
        const buffer = Buffer.from(await file.arrayBuffer());
        imageUrl = await new Promise<string>((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: 'smart-dashboard' },
            (error, result) => {
              if (error) return reject(error);
              resolve(result!.secure_url);
            }
          );

          const { Readable } = require('stream');
          Readable.from(buffer).pipe(stream);
        });
      }

      contents.push({
        title: contentTitle,
        description: contentDesc,
        image: imageUrl,
      });
    }

    const dashboard = await SmartDashboard.create({ slug, title, description, contents });
    return NextResponse.json({ data: dashboard }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: (err as any).message }, { status: 500 });
  }
}


// GET: Fetch all dashboards

export async function GET(req: NextRequest) {
  await ensureDb();

  try {
    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get('page') || '1'); // default page 1
    const limit = parseInt(url.searchParams.get('limit') || '10'); // default 10 items per page

    const skip = (page - 1) * limit;

    const total = await SmartDashboard.countDocuments();
    const dashboards = await SmartDashboard.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }); // optional: latest first

    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      data: dashboards,
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: (err as any).message }, { status: 500 });
  }
}

