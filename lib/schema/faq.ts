// lib/schema/faq.ts

import { SchemaResult } from "./types";

export function generateFaqSchema(faqData: any[]): SchemaResult {
  if (!faqData?.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.flatMap((course: any) =>
      course.faqs.map((faq: any) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    ),
  };
}
