import mongoose, { Schema, model, models } from "mongoose";

const topicSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    technologyIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Technology",
      },
    ],

    mediaAssetId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MediaAsset",
    },

    icon: {
      type: String,
      default: "",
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

export default models.Topic || model("Topic", topicSchema);
