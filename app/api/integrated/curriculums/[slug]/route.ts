import { NextRequest, NextResponse } from 'next/server';
import { ensureDb } from "@/lib/api/db";
import Curriculum from '@/models/integrated/Curriculum';

export async function GET(_req: NextRequest, context: { params: Promise<{ slug: string }> }) {
  await ensureDb();
  const { slug } = await context.params;
  const curriculum = await Curriculum.findOne({ slug }).lean();
  return NextResponse.json(curriculum || null);
}

