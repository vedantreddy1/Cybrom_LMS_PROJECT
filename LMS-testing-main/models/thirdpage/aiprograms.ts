import mongoose from "mongoose";

// Cards Schema
const AIprogramsSchema = new mongoose.Schema({
  title: { type: String },
  subtitles: [{ subtitle: { type: String } }],
});

export default mongoose.models.aiprograms ||
  mongoose.model("aiprograms", AIprogramsSchema);
