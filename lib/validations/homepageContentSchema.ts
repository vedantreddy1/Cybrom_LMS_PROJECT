import { z } from "zod";

export const homepageContentSchema = z.object({
  slug: z.string().min(1, "Slug is required"),
  seoTitle: z.string().min(5, "SEO Title must be at least 5 characters"),
  seoDescription: z.string().min(10, "SEO Description must be at least 10 characters"),
  certificationNote: z.string().optional(),

  features: z.array(z.string().min(2, "Feature must be at least 2 characters"))
    .min(1, "At least one feature is required"),

  highlights: z
    .array(
      z.object({
        count: z.string().min(1, "Count is required"),
        label: z.string().min(2, "Label is required"),
      })
    )
    .min(1, "At least one highlight is required"),
});

export type HomepageContentSchema = z.infer<typeof homepageContentSchema>;
