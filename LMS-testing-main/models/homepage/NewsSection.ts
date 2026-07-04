import mongoose, { Schema, Document } from "mongoose";

export interface INews extends Document {
  image: string;
  url: string;
  createdAt: Date;
}

const NewsSchema = new Schema<INews>(
  {
    image: { type: String, required: true },
    url: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.NewsSection ||
  mongoose.model("NewsSection", NewsSchema);
