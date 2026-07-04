// lib/schema/Blogs.ts

import { SchemaResult } from "./types";

export function generateBlogsSchema(matched: any): SchemaResult {
  if (!matched?.data) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    name: matched.data.title,
    description: matched.data.description,
    provider: {
      "@type": "Organization",
      name: "Cybrom",
    },
  };
}
