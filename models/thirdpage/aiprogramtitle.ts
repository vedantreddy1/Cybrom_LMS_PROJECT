import mongoose from "mongoose";

// Title Schema
const AIprogramsTitleSchema = new mongoose.Schema({
  title: { type: String },
  buttontext: { type: String },
  buttonlink: { type: String },
});

export default mongoose.models.aiprogramstitle ||
  mongoose.model("aiprogramstitle", AIprogramsTitleSchema);
