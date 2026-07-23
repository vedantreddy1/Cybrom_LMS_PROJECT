import mongoose from "mongoose";

// Define the subdocument schema for cards
const CourseBenefits = new mongoose.Schema(
  {
    title: { type: String },
    subtitle: { type: String },
  },
  {timestamps:true}
);

export default mongoose.models.coursebenefitstitle ||
  mongoose.model("coursebenefitstitle", CourseBenefits);
