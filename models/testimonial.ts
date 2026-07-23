import mongoose from "mongoose";

const TestimonialSchema = new mongoose.Schema(
  {
    title: { type: String },
    description: { type: String },
    testimonials: [
      { type: mongoose.Schema.Types.ObjectId, ref: "TestimonialItem" },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.Testimonial ||
  mongoose.model("Testimonial", TestimonialSchema);
