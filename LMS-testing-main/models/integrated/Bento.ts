import mongoose, { Schema, models, model } from "mongoose";

const BentoSchema = new Schema(
  {
    tabName: {
      type: String,
      required: true,
      trim: true,
    },
    images: [
      {
        type: String, 
        required: true,
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default models.Bento || model("Bento", BentoSchema);
