// validationSchema.ts
import { z } from "zod"

export const fieldSchema = z.object({
  studentname: z.string().min(1, "Student name is required"),
  studentimage: z.any().refine(file => file instanceof FileList && file.length > 0, {
    message: "Student image is required",
  }),
  collegename: z.string().min(1, "College name is required"),
  passoutyear: z.string().min(4, "Enter valid year"),
  coursefromcollege: z.string().min(1, "Course from college is required"),
  coursefromcybrom: z.string().min(1, "Course from Cybrom is required"),
  reviews: z.string().min(5, "Please provide a review"),
  ratings: z.string().min(1, "Ratings required"),
  placedat: z.string().min(1, "Placement location is required"),
  placedyear: z.string().min(4, "Enter valid year"),
})

export const formSchema = z.object({
  students: z.array(fieldSchema),
})

