import mongoose from "mongoose";

const featureSchema = new mongoose.Schema(
  {
    title: { type: String },
    description: { type: String },
    cards: [
      {
        title: { type: String },
        description: { type: String },
        bgimage: { type: String },
        bgcolor: {type: String}
      },
    ],
  },
  { timestamps: true }
);
const features = mongoose.models.features || mongoose.model("features", featureSchema);

export default features;
