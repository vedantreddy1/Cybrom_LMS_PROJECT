import { ensureDb } from "@/lib/api/db";

import CourseFAQ from "@/models/faqsection";

export async function getFaqBySlug(slug: string) {
  await ensureDb();

  return await CourseFAQ.find({
    slug,
  }).lean();
}
