import { connectDB } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import Category from "@/models/Category";

function sortBlogs(blogs: any[]) {
  return blogs.sort((a, b) => {
    if (a.isFeatured !== b.isFeatured) {
      return b.isFeatured ? 1 : -1;
    }

    if ((a.displayOrder ?? 999) !== (b.displayOrder ?? 999)) {
      return (a.displayOrder ?? 999) - (b.displayOrder ?? 999);
    }

    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

export async function GET(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);

  const homepage = searchParams.get("homepage");
  const programSlug = searchParams.get("programSlug");
  const subprogramSlug = searchParams.get("subprogramSlug");
  const typeSlug = searchParams.get("typeSlug");
  const categories = await Category.find({});

const allBlogs = categories.flatMap((category: any) => {
  return category.blogs.map((blog: any) => ({
    ...blog.toObject(),
    categorySlug: category.slug,
  }));
});
 if (homepage === "true") {
   const blogs = allBlogs.filter((blog: any) => blog.showOn?.homepage);

   return NextResponse.json(sortBlogs(blogs).slice(0,3));
 }
  const blogs = allBlogs.filter((blog: any) => {
    const showOn = blog.showOn || {};

    const programMatch =
  programSlug &&
  (Array.isArray(showOn.programs)
    ? showOn.programs.includes(programSlug)
    : showOn.programs === programSlug);

    const subprogramMatch =
      subprogramSlug && showOn.subprograms?.includes(subprogramSlug);

    const typeMatch = typeSlug && showOn.types?.includes(typeSlug);
    console.log({
      title: blog.title,
      programMatch,
      subprogramMatch,
      typeMatch,
    });

    // return programMatch || subprogramMatch || typeMatch;
if (typeSlug) {
  return (
    typeMatch ||        // course blogs
    subprogramMatch 
    // || // parent subprogram blogs
    // programMatch       // parent program blogs
  );
}

if (subprogramSlug) {
  return (
    subprogramMatch
    //  || // subprogram blogs
    // programMatch       // parent program blogs
  );
}

if (programSlug) {
  return programMatch;
}

return false;
  });
  const uniqueBlogs = Array.from(
    new Map(blogs.map((blog: any) => [blog._id.toString(), blog])).values(),
  );

  const latestBlogs  = sortBlogs(uniqueBlogs).slice(0,3);
  console.log(blogs);
    

  return NextResponse.json(sortBlogs(latestBlogs));
}
