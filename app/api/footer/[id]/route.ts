import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Footer from "@/models/footer";

export async function GET(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  const footer = await Footer.findById(id);
  return NextResponse.json(footer);
}

export async function PUT(_req: NextRequest, context: any) {
  await ensureDb();
  const body = await _req.json();

  // Fix validation - set default logo if missing
  if (!body.companyLogo || !body.companyLogo.logo || body.companyLogo.logo.trim() === '') {
    body.companyLogo = {
      ...body.companyLogo,
      logo: '/images/default-logo.png'
    };
  }

  const { id } = await context.params;
  const footer = await Footer.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json(footer);
}


export async function DELETE(_req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;
  await Footer.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
