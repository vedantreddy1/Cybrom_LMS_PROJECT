// app/api/subprograms/route.ts

import { NextResponse } from 'next/server';
import Program from '@/models/Program'; 
import { ensureDb } from "@/lib/api/db";
export async function GET() {
  try {
    await ensureDb();

    const programs = await Program.find({}, 'subprograms').lean(); 
    const allSubprograms = programs.flatMap((program) => program.subprograms);

    return NextResponse.json(allSubprograms);
  } catch (error) {
    console.error('[SUBPROGRAMS_GET]', error);
    return NextResponse.json({ error: 'Failed to fetch subprograms' }, { status: 500 });
  }
}
