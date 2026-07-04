// app/api/footer/route.ts
import { ensureDb } from "@/lib/api/db";
import Footer from "@/models/footer";
import { NextResponse } from "next/server";

// Get All Footer Data
export async function GET() {
  await ensureDb();
  const data = await Footer.find().sort({ createdAt: -1 });
  return NextResponse.json(data);
}

// Create New Footer
export async function POST(req: Request) {
  await ensureDb();
  const body = await req.json();

  // Fix validation - set default logo if missing
  if (!body.companyLogo || !body.companyLogo.logo || body.companyLogo.logo.trim() === '') {
    body.companyLogo = {
      ...body.companyLogo,
      logo: '/images/default-logo.png'
    };
  }

  const created = await Footer.create(body);
  return NextResponse.json(created);
}

