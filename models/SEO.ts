// models/SEO.ts
import { Schema, model, models, Document } from "mongoose";

export interface ISEO extends Document {
  slug?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  canonical?: string;
  robots?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  enabledSchemas?: string[];
  customSchemas?: Record<string, any>[];
}

const seoSchema = new Schema<ISEO>(
  {
    slug: String,
    metaTitle: String,
    metaDescription: String,
    metaKeywords: String,
    canonical: String,
    robots: { type: String, default: "index, follow" },
    ogTitle: String,
    ogDescription: String,
    ogImage: String,
    twitterTitle: String,
    twitterDescription: String,
    twitterImage: String,
    enabledSchemas: {
      type: [String],
      default: [],
    },

    customSchemas: {
      type: [Schema.Types.Mixed],
      default: [],
    },
  },
  { timestamps: true },
);

const SEO = models.SEO || model<ISEO>("SEO", seoSchema);
export default SEO;
