// models/CourseFAQ.ts
import mongoose from "mongoose";

const faqSchema = new mongoose.Schema(
  {
    slug: {
      type: String
    },
    courseTitle: {
      type: String,
      required: true,
    },
    faqs: [
      {
        question: {
          type: String,
          required: true,
        },
        answer: {
          type: String,
          required: true,
        },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.CourseFAQ ||mongoose.model("CourseFAQ", faqSchema);
