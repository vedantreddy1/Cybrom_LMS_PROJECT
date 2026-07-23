import { z } from "zod";

export const registrationFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  contact: z
    .string()
    .regex(/^[0-9]{10}$/, "Contact must be a valid 10-digit number"),
  branch: z.string().min(1, "Branch is required"),
});

export type RegistrationFormType = z.infer<typeof registrationFormSchema>;
