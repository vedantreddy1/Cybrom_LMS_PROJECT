import { NextRequest, NextResponse } from 'next/server'
import { ensureDb } from "@/lib/api/db";
import WhyUs from '@/models/homepage/whyus'

// PUT (Update)
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const awaitedParams = await params;
    const id = awaitedParams.id;
    await ensureDb();
    const body = await req.json();
    const updated = await WhyUs.findByIdAndUpdate(id, body, { new: true });
    if (!updated) return NextResponse.json({ message: 'Not found' }, { status: 404 });
    return NextResponse.json({ message: 'Updated ✅', data: updated });
  } catch (err) {
    return NextResponse.json({ message: 'Failed to update ❌', error: err }, { status: 500 });
  }
}

// DELETE
export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const awaitedParams = await params;
    const id = awaitedParams.id;
    await ensureDb();
    const deleted = await WhyUs.findByIdAndDelete(id);
    if (!deleted) return NextResponse.json({ message: 'Not found' }, { status: 404 });
    return NextResponse.json({ message: 'Deleted ✅' });
  } catch (err) {
    return NextResponse.json({ message: 'Failed to delete ❌', error: err }, { status: 500 });
  }
}


// GET
export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const awaitedParams = await params;
    const id = awaitedParams.id;
    await ensureDb();
    const data = await WhyUs.findById(id);
    if (!data) return NextResponse.json({ data, message: 'Data Not found' }, { status: 404 });
    return NextResponse.json({ data, status: 200 });
  } catch (err) {
    return NextResponse.json({ message: 'Failed to fetch ❌', error: err }, { status: 500 });
  }
}
