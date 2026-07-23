import mongoose, { Schema, model, models } from "mongoose";

const technologySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    color: String,

    slug: {
      type: String,
      required: true,
      unique: true,
    },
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
 
    icon: {
      type: String,
      // required: true,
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

export default models.Technology || model("Technology", technologySchema);
