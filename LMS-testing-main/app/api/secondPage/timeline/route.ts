// app/api/secondPage/timeline/route.ts
import { NextResponse } from 'next/server';
import { ensureDb } from "@/lib/api/db";
import Timeline from '@/models/Timeline';

// GET: Fetch all timeline data
export async function GET() {
  try {
    await ensureDb();
    const timelines = await Timeline.find();

    return NextResponse.json(timelines);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}

// POST: Add single or multiple timeline entries
export async function POST(req: Request) {
  try {
    await ensureDb();
    const body = await req.json();

    const dataArray = Array.isArray(body) ? body : [body];

    const isValid = dataArray.every(
      (item) =>
        item.title &&
        item.uniqKey &&
        Array.isArray(item.descriptions) &&
        Array.isArray(item.images)
    );

    if (!isValid) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const created = await Timeline.insertMany(dataArray);
    return NextResponse.json({ success: true, data: created });
  } catch (error) {

    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
