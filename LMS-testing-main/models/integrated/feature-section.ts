import mongoose, { Schema, Document, models } from "mongoose";

export interface FeatureItem {
  titleText: string;
  subHeading: string;
  description: string;
  image: string;
}

export interface FeatureSectionDocument extends Document {
  items: FeatureItem[];
  createdAt: Date;
  updatedAt: Date;
}

const FeatureItemSchema = new Schema<FeatureItem>(
  {
    titleText: { type: String, trim: true },
    subHeading: { type: String,  trim: true },
    description: { type: String, trim: true },
    image: { type: String,  },
  },
  { _id: false }
);

const FeatureSectionSchema = new Schema<FeatureSectionDocument>(
  {
    items: { type: [FeatureItemSchema] },
  },
  { timestamps: true }
);

export default models.FeatureSection || mongoose.model<FeatureSectionDocument>("FeatureSection", FeatureSectionSchema);    