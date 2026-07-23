import type { Metadata } from "next";

const SITE_URL = "https://cybrom.com";
const META_DESC_MAX = 155;
const META_TITLE_MAX = 60;

export type SeoRecord = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  canonical?: string;
  robots?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;

  enabledSchemas?: string[];
  customSchemas?: Record<string, any>[];
};

export function truncateMetaDescription(text?: string): string | undefined {
  if (!text) return undefined;
  const trimmed = text.trim();
  if (trimmed.length <= META_DESC_MAX) return trimmed;
  return `${trimmed.slice(0, META_DESC_MAX - 3).trimEnd()}...`;
}

export function truncateMetaTitle(text?: string): string | undefined {
  if (!text) return undefined;
  const trimmed = text.trim();
  if (trimmed.length <= META_TITLE_MAX) return trimmed;
  return `${trimmed.slice(0, META_TITLE_MAX - 3).trimEnd()}...`;
}

/** Normalize to the indexable apex domain and validate path */
export function resolveCanonical(canonical?: string): string | undefined {
  if (!canonical?.trim()) return undefined;

  try {
    const url = canonical.startsWith("http")
      ? new URL(canonical)
      : new URL(canonical.startsWith("/") ? canonical : `/${canonical}`, SITE_URL);

    if (!url.hostname.endsWith("cybrom.com")) return undefined;

    // Always use non-www (www redirects to apex in next.config)
    url.hostname = "cybrom.com";
    url.protocol = "https:";

    if (
      url.pathname.startsWith("/admin") ||
      url.pathname.startsWith("/authentication") ||
      url.pathname.startsWith("/api")
    ) {
      return undefined;
    }
    if (url.pathname.includes("not-found") || url.pathname.includes("404")) {
      return undefined;
    }

    return url.toString();
  } catch {
    return undefined;
  }
}

function normalizePath(path: string): string {
  const withSlash = path.startsWith("/") ? path : `/${path}`;
  return withSlash.replace(/\/+$/, "") || "/";
}

/** Prefer self-referencing canonical when CMS value points elsewhere or uses www */
export function resolvePageCanonical(
  cmsCanonical: string | undefined,
  expectedPathname: string
): string | undefined {
  const expected = normalizePath(expectedPathname);
  const selfCanonical = resolveCanonical(`${SITE_URL}${expected}`);

  const cmsResolved = resolveCanonical(cmsCanonical);
  if (!cmsResolved) return selfCanonical;

  const cmsPath = normalizePath(new URL(cmsResolved).pathname);
  if (cmsPath !== expected) return selfCanonical;

  return cmsResolved;
}

function parseRobots(robots?: string): Metadata["robots"] {
  if (!robots?.trim()) return { index: true, follow: true };
  const value = robots.toLowerCase();
  return {
    index: !value.includes("noindex"),
    follow: !value.includes("nofollow"),
  };
}

/** Fallback metadata when no SEO record exists in the CMS */
export function buildFallbackMetadata(
  pathname: string,
  title: string,
  description?: string
): Metadata {
  const canonical = resolveCanonical(pathname.startsWith("http") ? pathname : `${SITE_URL}${pathname.startsWith("/") ? pathname : `/${pathname}`}`);

  return {
    metadataBase: new URL(SITE_URL),
    title: truncateMetaTitle(`${title} | Cybrom`) ?? `${title} | Cybrom`,
    description:
      truncateMetaDescription(description) ??
      `Explore ${title} at Cybrom Technology — job-oriented IT training in Central India.`,
    ...(canonical ? { alternates: { canonical } } : {}),
    robots: { index: true, follow: true },
  };
}

export function buildMetadataFromSeo(
  seo: SeoRecord | null,
  expectedPathname?: string
): Metadata {
  if (!seo) {
    return {
      title: "Page Not Found",
      description: "The page you're looking for does not exist.",
      robots: { index: false, follow: false },
    };
  }

  const title = truncateMetaTitle(seo.metaTitle) ?? "Cybrom Technology";
  const description =
    truncateMetaDescription(seo.metaDescription) ??
    "Cybrom Technology — job-oriented IT training in Central India.";
  const canonical = expectedPathname
    ? resolvePageCanonical(seo.canonical, expectedPathname)
    : resolveCanonical(seo.canonical);

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: seo.metaKeywords,
    robots: parseRobots(seo.robots),
    ...(canonical
      ? {
          alternates: { canonical },
          openGraph: {
            title: truncateMetaTitle(seo.ogTitle || seo.metaTitle) ?? title,
            description:
              truncateMetaDescription(seo.ogDescription || seo.metaDescription) ??
              description,
            url: canonical,
            images: seo.ogImage ? [seo.ogImage] : [],
            type: "website" as const,
          },
        }
      : {
          openGraph: {
            title: truncateMetaTitle(seo.ogTitle || seo.metaTitle) ?? title,
            description:
              truncateMetaDescription(seo.ogDescription || seo.metaDescription) ??
              description,
            images: seo.ogImage ? [seo.ogImage] : [],
            type: "website" as const,
          },
        }),
    twitter: {
      card: "summary_large_image",
      title: truncateMetaTitle(seo.twitterTitle || seo.metaTitle) ?? title,
      description:
        truncateMetaDescription(seo.twitterDescription || seo.metaDescription) ??
        description,
      images: seo.twitterImage ? [seo.twitterImage] : [],
    },
  };
}
