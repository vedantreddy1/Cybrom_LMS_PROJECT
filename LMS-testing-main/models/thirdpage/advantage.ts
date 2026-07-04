import mongoose from "mongoose";

const AdvantageItemSchema = new mongoose.Schema({
  icon: { type: String, required: true },
  content: { type: String, required: true },
});

const AdvantageSchema = new mongoose.Schema(
  {
    heading: { type: String, required: true },
    subHeading: { type: String },
    backgroundImageUrl: { type: String },
    imageUrl: { type: String },
    advantages: { type: [AdvantageItemSchema], default: [] },
  },
  { timestamps: true }
);

export default mongoose.models.Advantage ||
  mongoose.model("Advantage", AdvantageSchema);
