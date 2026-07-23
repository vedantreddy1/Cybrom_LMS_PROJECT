import mongoose, { Schema, model, models } from "mongoose";

const highlightSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    icon: {
      type: String,
      default: "",
    },
   mediaAssetId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MediaAsset",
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

export default models.Highlight || model("Highlight", highlightSchema);
