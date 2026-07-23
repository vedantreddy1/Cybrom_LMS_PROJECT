import mongoose, { Schema, model, models } from "mongoose";

const toolSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    icon: {
      type: String,
      default: "",
    },
   mediaAssetId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MediaAsset",
    },
    category: {
      type: String,
      default: "General",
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

export default models.Tool || model("Tool", toolSchema);
