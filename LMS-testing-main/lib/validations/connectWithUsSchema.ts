import { z } from "zod";

export const connectWithUsSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  contact: z
    .string()
    .regex(/^[0-9]{10}$/, "Phone number must be 10 digits"),
  course: z.string().min(2, "Course name must be at least 2 characters"),
});

export type ConnectWithUsFormType = z.infer<typeof connectWithUsSchema>;
