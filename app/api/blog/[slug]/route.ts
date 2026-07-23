import { NextResponse, NextRequest } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Category from "@/models/Category";

export async function GET(_req: NextRequest, context: any) {
  const { slug } = await context.params;

  try {
    await ensureDb();

    // Find category containing this blog
    const category = await Category.findOne({ "blogs.slug": slug });

    if (!category) {
      return NextResponse.json(
        { message: "Blog not found" },
        { status: 404 }
      );
    }

    // Find the single blog
    const blog = category.blogs.find((b: any) => b.slug === slug);

    if (!blog) {
      return NextResponse.json(
        { message: "Blog not found" },
        { status: 404 }
      );
    }

    // RELATED BLOGS → same category, except this blog
    const relatedBlogs = category.blogs.filter((b: any) => b.slug !== slug);

    // SEND BOTH IN RESPONSE
    return NextResponse.json({
      blog,
      relatedBlogs,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
