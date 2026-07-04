import { NextRequest, NextResponse } from "next/server";
import Hero from "@/models/homepage/home";
import { ensureDb } from "@/lib/api/db";
export async function GET() {
  try {
    await ensureDb();
    const heroes = await Hero.find().sort({ createdAt: -1 });
    return NextResponse.json(heroes);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch heroes" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDb();
    const body = await req.json();
    // Quick required fields validation
    const requiredFields = ['bgImage', 'logoImage', 'highlightText', 'title', 'content', 'buttonText'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 });
      }
    }
    if (typeof body.bgImage !== 'object' || !body.bgImage.url || !body.bgImage.public_id) {
      return NextResponse.json({ error: 'bgImage must have url and public_id' }, { status: 400 });
    }
    if (typeof body.logoImage !== 'object' || !body.logoImage.url || !body.logoImage.public_id) {
      return NextResponse.json({ error: 'logoImage must have url and public_id' }, { status: 400 });
    }

    const hero = await Hero.create(body);
    console.log('✅ Hero created:', hero._id);
    return NextResponse.json(hero, { status: 201 });
  } catch (err: any) {
    console.error('❌ Hero POST error:', err.message || err, err.stack);
    return NextResponse.json({ 
      error: 'Failed to create hero', 
      details: err.message || 'Unknown error',
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    }, { status: 500 });
  }
}
