import * as z from "zod";

export const SignUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  contact: z.string().regex(/^\+?[0-9]{10,15}$/, "Enter a valid phone number"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  permissions: z.array(z.string()),

  isActive: z.enum(["active", "inactive"]),

  accessNote: z.string().optional(),
});

export type SignUpFormValues = z.infer<typeof SignUpSchema>;
