// models/VideoSection.ts
import mongoose, { Schema, Document } from "mongoose";

export interface IVideoSection extends Document {
  title: string;
  highlightWord:string;
  subTitle: string;
  videoUrl: string;
  label: string;
  thumbnailUrl: string; // ✅ Added thumbnail field
}

const VideoSectionSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    highlightWord:{ type: String},
    subTitle: { type: String, required: true },
    videoUrl: { type: String, required: true },
    label: { type: String, required: true },
    thumbnailUrl: { type: String, required: true }, // ✅ Added here
  },
  { timestamps: true }
);

export default mongoose.models.VideoSection ||
  mongoose.model<IVideoSection>("VideoSection", VideoSectionSchema);
