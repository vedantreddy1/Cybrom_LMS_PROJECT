import mongoose, { Schema, model, models } from "mongoose";

const MediaAssetSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    fileUrl: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: ["icon", "image", "banner", "logo"],
      default: "icon",
    },

    category: {
      type: String,
      enum: [
        "frontend",
        "backend",
        "database",
        "cloud",
        "ai",
        "marketing",
        "security",
        "design",
        "general",
      ],
      default: "general",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "SignUp",
    },
  },
  {
    timestamps: true,
  },
);

const MediaAsset = models.MediaAsset || model("MediaAsset", MediaAssetSchema);

export default MediaAsset;
