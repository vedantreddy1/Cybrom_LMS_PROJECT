import mongoose from "mongoose";

// Define the subdocument schema for cards
const CourseBenefits = new mongoose.Schema(
  {
    image: { type: String },
    bgcolor: { type: String },
    title: { type: String },
    description: { type: String },
  },
  {timestamps:true}
);

export default mongoose.models.coursebenefits || mongoose.model("coursebenefits", CourseBenefits);
