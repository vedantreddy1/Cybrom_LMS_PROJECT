// models/HomepageContent.ts

import mongoose, { Schema, Document } from 'mongoose';

const HighlightSchema = new Schema({
  count: { type: String, required: true },
  label: { type: String, required: true },
});

export interface IHighlight {
  count: string;
  label: string;
}

export interface IHomepageContent extends Document {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  highlights: IHighlight[];
  features: string[];
  certificationNote: string;
}

const HomepageContentSchema = new Schema<IHomepageContent>({
  slug: { type: String, required: true, unique: true }, 
  seoTitle: { type: String, required: true },
  seoDescription: { type: String, required: true },
  highlights: { type: [HighlightSchema], required: true },
  features: { type: [], required: true },
  certificationNote: { type: String, required: true },
}, {
  timestamps: true,
});

const HomepageContent = mongoose.models.HomepageContent || mongoose.model<IHomepageContent>('HomepageContent', HomepageContentSchema);

export default HomepageContent;
