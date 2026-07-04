import { NextRequest, NextResponse } from 'next/server';
import { ensureDb } from "@/lib/api/db";
import Program from '@/models/Program';

export async function POST(req: NextRequest) {
  try {
    await ensureDb();
    const body = await req.json();

    // ✅ Ensure slug is provided
    if (!body.slug) {
      return NextResponse.json(
        { error: 'Slug is required.' },
        { status: 400 }
      );
    }

    // ✅ Check if slug already exists
    const existingProgram = await Program.findOne({ slug: body.slug });
    if (existingProgram) {
      return NextResponse.json(
        { error: `A program with slug "${body.slug}" already exists.` },
        { status: 400 }
      );
    }

    // ✅ Create program only if slug is unique
    const newProgram = await Program.create(body);

    return NextResponse.json(newProgram, { status: 201 });
  } catch (error: any) {
    console.error('[PROGRAM_POST_ERROR]', error);

    return NextResponse.json(
      { error: error.message || 'Failed to create program' },
      { status: 500 }
    );
  }
}
export async function GET() {
  await ensureDb();
  const programs = await Program.find({}).lean(); // .lean() for plain JS objects
  return NextResponse.json(programs);
}