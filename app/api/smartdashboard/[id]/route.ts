
import { NextRequest, NextResponse } from 'next/server';
import SmartDashboard from '@/models/smartdashboard';
import cloudinary from '@/lib/cloudinary';
import { ensureDb } from "@/lib/api/db";
// Delete a dashboard by ID
export async function DELETE(req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });


  try {
    // Find dashboard first
    const dashboard = await SmartDashboard.findById(id);
    if (!dashboard) return NextResponse.json({ error: 'SmartDashboard not found' }, { status: 404 });

    // Delete all associated content images from Cloudinary
    for (const content of dashboard.contents) {
      if (content.image) {
        try {
          const parts = content.image.split('/');
          const filename = parts.pop()?.split('.')[0]; // extract public ID
          if (filename) {
            await cloudinary.uploader.destroy(`smart-dashboard/${filename}`);
          }
        } catch (err) {
          console.error('Failed to delete image:', err);
        }
      }
    }

    // Delete dashboard document
    await SmartDashboard.findByIdAndDelete(id);

    return NextResponse.json({ message: 'SmartDashboard deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: (error as any).message }, { status: 500 });
  }
}


export const config = { api: { bodyParser: false } };
export async function PATCH(req: NextRequest, context: any) {
  await ensureDb();
  try {
    const formData = await req.formData();
    const { id } = await context.params;
    if (!id) return NextResponse.json({ error: 'Dashboard ID is required' }, { status: 400 });


    const slug = formData.get('slug')?.toString() || '';
    const title = formData.get('title')?.toString() || '';
    const description = formData.get('description')?.toString() || '';

    // Find existing dashboard
    const existingDashboard = await SmartDashboard.findById(id);
    if (!existingDashboard) return NextResponse.json({ error: 'Dashboard not found' }, { status: 404 });

    // Dynamically extract contents
    const contents: any[] = [];
    const contentIndexes = new Set<number>();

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
        // Delete old image if exists
        const oldImageUrl = existingDashboard.contents[index]?.image;
        if (oldImageUrl) {
          try {
            const publicId = oldImageUrl.split('/').pop()?.split('.')[0]; // extract public ID
            if (publicId) await cloudinary.uploader.destroy(`smart-dashboard/${publicId}`);
          } catch (err) {
            console.error('Failed to delete old image:', err);
          }
        }

        // Upload new image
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
      } else {
        // Keep old image if no new file uploaded
        imageUrl = existingDashboard.contents[index]?.image || '';
      }

      contents.push({
        title: contentTitle,
        description: contentDesc,
        image: imageUrl,
      });
    }

    const dashboard = await SmartDashboard.findByIdAndUpdate(
      id,
      { slug, title, description, contents },
      { new: true }
    );

    return NextResponse.json({ data: dashboard }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: (err as any).message }, { status: 500 });
  }
}



export async function GET(req: NextRequest, context:any) {
  await ensureDb();
  const { id } = await context.params;
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  try {
    const dashboard = await SmartDashboard.findById(id);
    if (!dashboard) return NextResponse.json({ error: 'Dashboard not found' }, { status: 404 });
    return NextResponse.json({ data: dashboard });
  } catch (error) {
    return NextResponse.json({ error: (error as any).message }, { status: 500 });
  }
}

// PATCH: Update a dashboard by ID
