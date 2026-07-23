import { z } from "zod";

export const typeSchema = z.object({
  title: z.string().min(1, "Type title is required"),
  slug: z.string().optional(),
  imageUrl: z.string().optional(),
  description: z.string().optional(),
  urlslug: z
    .string()
    .regex(/^[a-z0-9-]+$/, {
      message: "Only lowercase letters, numbers, and hyphens allowed",
    })
    .optional(),
});


// ✅ Subprogram now optional types
export const subprogramSchema = z.object({
  title: z.string().min(1, "Subprogram title is required"),
  slug: z.string().optional(),
  description: z.string().optional(),
  types: z.array(typeSchema).optional(),
  imageUrl: z.string().optional(),
  bgColor: z.string().optional(),
  buttonText: z.string().optional(),
});

// ✅ Program now optional subprograms
export const programSchema = z.object({
  title: z.string().min(1, "Program title is required"),
  slug: z.string().optional(),
  description: z.string().optional(),
  subprograms: z.array(subprogramSchema).optional(), 
});
