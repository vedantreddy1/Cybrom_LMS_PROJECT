import mongoose, { Schema, model, models } from "mongoose";

const careerSchema = new Schema(
  {
    role: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
    },

    salaryRange: {
      type: String,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export default models.Career || model("Career", careerSchema);
