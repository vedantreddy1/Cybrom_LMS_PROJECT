import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Category from "@/models/Category";
import mongoose from "mongoose";

export async function GET(_req: NextRequest) {
  await ensureDb();

  const url = new URL(_req.url);
  const segments = url.pathname.split("/");
  const categoryId = segments[segments.length - 2];

  if (!mongoose.Types.ObjectId.isValid(categoryId)) {
    return NextResponse.json({ error: "Invalid category ID" }, { status: 400 });
  }

  const category = await Category.findById(categoryId);
  return NextResponse.json(category?.blogs || []);
}

export async function POST(_req: NextRequest) {
  await ensureDb();

  const url = new URL(_req.url);
  const segments = url.pathname.split("/");
  const categoryId = segments[segments.length - 2];

  if (!mongoose.Types.ObjectId.isValid(categoryId)) {
    return NextResponse.json({ error: "Invalid category ID" }, { status: 400 });
  }

  const body = await _req.json();
  const category = await Category.findById(categoryId);

  if (!category) {
    return NextResponse.json({ error: "Category not found" }, { status: 404 });
  }

  if (category.type === "carousel" && category.blogs.length >= 1) {
    return NextResponse.json(
      { error: "Carousel category can contain only ONE blog item." },
      { status: 400 },
    );
  }

  // Push new blog with all fields
  category.blogs.push({
    title: body.title,
    slug: body.slug,
    image: body.image,
    description: body.description,
    longDescription: body.longDescription || "",
    readTime: body.readTime || 1,
    date: body.date || new Date(),
    metaTitle: body.metaTitle || "",
    metaDescription: body.metaDescription || "",
    metaKeywords: body.metaKeywords || [],
    author: body.author || "Cybrom Team",
    excerpt: body.excerpt || "",
    isFeatured: body.isFeatured || false,
    displayOrder: body.displayOrder ?? 999,

    showOn: {
      homepage: body.showOn?.homepage ?? false,
      programs: body.showOn?.programs ?? [],
      subprograms: body.showOn?.subprograms ?? [],
      types: body.showOn?.types ?? [],
    },
  });

  await category.save();
  return NextResponse.json(category.blogs);
}
