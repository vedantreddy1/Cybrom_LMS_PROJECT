import mongoose from "mongoose";

const TestimonialItemSchema = new mongoose.Schema(
  {
    slug: { type: String},
    bgcolor: { type: String},
    branch: { type: String},
    logo: { type: String },
    image: { type: String },
    name:{ type: String },
  },
  { timestamps: true }
);

export default mongoose.models.TestimonialItem ||
  mongoose.model("TestimonialItem", TestimonialItemSchema);
