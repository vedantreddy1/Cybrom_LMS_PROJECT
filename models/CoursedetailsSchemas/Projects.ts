import { Schema, model, models } from "mongoose";

const projectSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    // image: {
    //   type: String,
    //   default: "",
    // },
    mediaAssetId: {
      type: Schema.Types.ObjectId,
      ref: "MediaAsset",
    },
    // description: {
    //   type: String,
    //   default: "",
    // },

    category: {
      type: String,
      default: "General",
    },

    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    technologies: [
      {
        type: Schema.Types.ObjectId,
        ref: "Technology",
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export default models.ProjectCourse || model("ProjectCourse", projectSchema);
