import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Category from "@/models/Category";
import mongoose from "mongoose";

export async function PATCH(_req: NextRequest) {
  await ensureDb();

  const url = new URL(_req.url);
  const segments = url.pathname.split("/");
  const categoryId = segments[segments.length - 3];
  const blogId = segments[segments.length - 1];

  if (
    !mongoose.Types.ObjectId.isValid(categoryId) ||
    !mongoose.Types.ObjectId.isValid(blogId)
  ) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const body = await _req.json();
  const category = await Category.findById(categoryId);
  if (!category)
    return NextResponse.json({ error: "Category not found" }, { status: 404 });

  const blog = category.blogs.id(blogId);
  if (!blog)
    return NextResponse.json({ error: "Blog not found" }, { status: 404 });

  blog.title = body.title || blog.title;
  blog.slug = body.slug || blog.slug;
  blog.image = body.image || blog.image;
  blog.description = body.description || blog.description;
  blog.longDescription = body.longDescription || blog.longDescription;
  blog.readTime = body.readTime || blog.readTime;
  blog.date = body.date || blog.date;
  blog.metaTitle = body.metaTitle || blog.metaTitle;
  blog.metaDescription = body.metaDescription || blog.metaDescription;
  blog.metaKeywords = body.metaKeywords || blog.metaKeywords;
  ((blog.excerpt = body.excerpt ?? blog.excerpt),
    (blog.author = body.author ?? blog.author),
    (blog.isFeatured = body.isFeatured ?? blog.isFeatured));

  await category.save();
  return NextResponse.json(blog);
}

export async function DELETE(_req: NextRequest) {
  await ensureDb();

  const url = new URL(_req.url);
  const segments = url.pathname.split("/");
  const categoryId = segments[segments.length - 3];
  const blogId = segments[segments.length - 1];

  if (
    !mongoose.Types.ObjectId.isValid(categoryId) ||
    !mongoose.Types.ObjectId.isValid(blogId)
  ) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const category = await Category.findById(categoryId);
  if (!category)
    return NextResponse.json({ error: "Category not found" }, { status: 404 });

  const blog = category.blogs.id(blogId);
  if (!blog)
    return NextResponse.json({ error: "Blog not found" }, { status: 404 });

  // FIXED 🔥
  category.blogs.pull(blogId);
  await category.save();

  return NextResponse.json({ message: "Blog deleted successfully" });
}
