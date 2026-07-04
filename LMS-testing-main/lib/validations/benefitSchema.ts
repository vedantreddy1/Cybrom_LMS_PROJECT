import { z } from "zod";

export const benefitItemSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  images: z.array(z.any()).optional(),
});

export const benefitSectionSchema = z.object({
  sectionName: z.string().min(2, "Section name is required"),
  items: z.array(benefitItemSchema),
});

export const benefitFormSchema = z.object({
  sections: z.array(benefitSectionSchema).min(1, "At least one section is required"),
});

export type BenefitFormInput = z.infer<typeof benefitFormSchema>;
