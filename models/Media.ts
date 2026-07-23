import mongoose, { Document, model, models, Schema } from "mongoose";



const MEDIA_CATEGORIES = [
  "partners",
  "companies",
  "recognitions",
  "why-cybrom",
] as const;

export type MediaCategories = (typeof MEDIA_CATEGORIES)[number];

export interface IMedia extends Document {
  title: string;
  imageUrl: string;
  category: MediaCategories;
}

const mediaSchema = new Schema<IMedia>(
  {
    title: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: MEDIA_CATEGORIES,
    },
  },
  { timestamps: true },
);

const Media = models.Media || model<IMedia>("Media", mediaSchema);

export default Media;
