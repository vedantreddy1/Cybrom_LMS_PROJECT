import BlogDetailClient from "./BlogDetailClient";
import Navbar from "@/components/ui/navbar";
import FooterWrapper from "@/app/admin/firstPage/footer/footer-wrapper";
import { buildFallbackMetadata } from "@/lib/seoMetadata";
import { notFound } from "next/navigation";

export interface PageProps {
  params: Promise<{ categorySlug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { categorySlug } = await params;
  return buildFallbackMetadata(
    `/blogs/${categorySlug}`,
    categorySlug.replace(/-/g, " "),
    "Read this blog article on Cybrom Technology."
  );
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { categorySlug } = await params;
  const apiUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  const res = await fetch(`${apiUrl}/api/blog/${categorySlug}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    notFound();
  }

  try {
    const { blog, relatedBlogs } = await res.json();
    return (
      <>
        <Navbar />
        <main className="pt-[100px] md:pt-[120px]">
          <BlogDetailClient
            blog={blog}
            relatedBlogs={relatedBlogs}
            courseInterest={categorySlug}
          />
        </main>
        <FooterWrapper />
      </>
    );
  } catch (error) {
    console.error("Error parsing blog response:", error);
    notFound();
  }
}
