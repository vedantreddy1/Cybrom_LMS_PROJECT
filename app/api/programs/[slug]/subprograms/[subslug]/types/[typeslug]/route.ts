import { NextRequest, NextResponse } from 'next/server';
import { ensureDb } from "@/lib/api/db";
import Program from '@/models/Program';

export async function GET(_req: NextRequest, context: any) {
  await ensureDb();

  const { slug, subslug, typeslug: urlslug } = await context.params; // 👈 this is actually the "urlslug"
  const program = await Program.findOne({ slug });

  const sub = program?.subprograms?.find((s: any) => s.slug === subslug);

  // 👇 Match type using `urlslug` instead of `slug`
  const type = sub?.types?.find((t: any) => t.urlslug === urlslug);

  return NextResponse.json(type || {});
}
