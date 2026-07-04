import mongoose, { Schema, model, models } from "mongoose";

const StudentSchema = new Schema({
  name: { type: String, required: true },
  image: { type: String, required: true },
});

const OrbitContentSchema = new Schema(
  {
    headingTitle: { type: String, required: true },
    highlightWord: { type: String },
    students: [StudentSchema],
  },
  { timestamps: true }
);

export default models.OrbitContent || model("OrbitContent", OrbitContentSchema);
