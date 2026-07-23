import { z } from "zod";

export const registerFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
//   name: z.string().min(2, "Name must be at least 2 characters"),
//   email: z.string().email("Invalid email address"),
//   contact: z
//     .string()
//     .regex(/^[0-9]{10}$/, "Contact must be a valid 10-digit number"),
//   branch: z.string().min(1, "Branch is required"),
  buttontext: z.string().min(1, "Button text is required"),
  description: z.string().min(5, "Description must be at least 5 characters"),
});

export type RegisterFormType = z.infer<typeof registerFormSchema>;
