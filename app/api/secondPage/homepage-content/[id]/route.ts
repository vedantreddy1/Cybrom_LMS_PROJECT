import { ensureDb } from "@/lib/api/db";
import HomepageContent from '@/models/homepageContent';
import { NextResponse } from 'next/server';

export async function PUT(req: Request, { params }: any) {
  await ensureDb();
  const body = await req.json();
  const updated = await HomepageContent.findByIdAndUpdate(params.id, body, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(req: Request, { params }: any) {
  await ensureDb();
  await HomepageContent.findByIdAndDelete(params.id);
  return NextResponse.json({ success: true });
}
