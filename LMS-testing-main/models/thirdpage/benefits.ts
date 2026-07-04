import mongoose from "mongoose";

const BenefitSchema = new mongoose.Schema(
  {
    title: { type: String },
    description: { type: String },
    cards: [
      {
        title: { type: String },
        description: { type: String },
        image: { type: String },
        bgimage: { type: String },
      },
    ],
  },
  { timestamps: true }
);
const Benefits = mongoose.models.thirdpage_benefits || mongoose.model("thirdpage_benefits", BenefitSchema);

export default Benefits;
