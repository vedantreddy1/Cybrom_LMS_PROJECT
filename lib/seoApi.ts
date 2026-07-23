// lib/seoApi.ts
import SEO from "@/models/SEO";
import { connectDB } from "@/lib/db";
import type { SeoRecord } from "@/lib/seoMetadata";

export async function fetchSEOBySlug(slug: string | string[]): Promise<SeoRecord | null> {
  try {
    if (!slug || (Array.isArray(slug) && slug.length === 0)) return null;

    await connectDB();

    const fullSlug = Array.isArray(slug) ? slug.join("/") : slug;
    const lastSlug = Array.isArray(slug) ? slug.at(-1) : slug;

    // Try full path first (e.g., "fullstack-web/python/course")
    let seo = await SEO.findOne({ slug: fullSlug }).lean();

    // Try last segment if full path fails and it's different (e.g., "course")
    if (!seo && lastSlug && lastSlug !== fullSlug) {
      seo = await SEO.findOne({ slug: lastSlug }).lean();
    }

    // Fallback to home if specifically requested or as a last resort for missing slugs
    if (!seo && (fullSlug === "home" || fullSlug === "/")) {
      seo = await SEO.findOne({ slug: "home" }).lean();
    }

    return (seo as SeoRecord | null) ?? null;
  } catch (error) {
    console.error("fetchSEOBySlug error:", error);
    return null;
  }
}
