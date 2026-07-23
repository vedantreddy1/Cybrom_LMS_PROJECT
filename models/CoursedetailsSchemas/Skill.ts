import mongoose, { Schema, model, models } from "mongoose";

const skillSchema = new Schema(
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
    color:String,

    category: {
      type: String,
      enum: [
        "Frontend",
        "Backend",
        "Database",
        "AI",
        "Data Science",
        "Cyber Security",
        "Digital Marketing",
        "DevOps",
        "Cloud",
        "Programming Language",
        "Framework",
        "Tool",
      ],
      required: true,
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

export default models.Skill || model("Skill", skillSchema);
