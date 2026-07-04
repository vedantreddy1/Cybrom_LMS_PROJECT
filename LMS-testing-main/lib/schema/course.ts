// lib/schema/course.ts

import { SchemaResult } from "./types";

export function generateCourseSchema(matched: any): SchemaResult {
  if (!matched?.data) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: matched.data.title,
    description: matched.data.description,
    provider: {
      "@type": "Organization",
      name: "Cybrom",
    },
  };
}
