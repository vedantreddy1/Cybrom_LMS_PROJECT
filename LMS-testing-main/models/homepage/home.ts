import mongoose, { Schema, Document } from "mongoose";

export interface IHero extends Document {
  bgImage: { url: string; public_id: string };
  logoImage: { url: string; public_id: string };
  highlightText: string;
  title: string;
  content: string;
  buttonText: string;
}

const HeroSchema: Schema = new Schema(
  {
    bgImage: {
      url: { type: String, required: true },
      public_id: { type: String, required: true },
    },
    logoImage: {
      url: { type: String, required: true },
      public_id: { type: String, required: true },
    },
    highlightText: { type: String, required: true },
    title: { type: String, required: true },
    content: { type: String, required: true },
    buttonText: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.HomeHero || mongoose.model<IHero>("HomeHero", HeroSchema);
