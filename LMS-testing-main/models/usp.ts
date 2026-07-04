import mongoose, { Schema, Document } from "mongoose";
import { USPItem } from "@/types/usp";

export interface IUSPSection extends Document {
  name: string;
  heading: string;
  buttonText?: string;
  buttonLink?: string;
  usps: USPItem[];
  createdAt: Date;
  updatedAt: Date;
}

const USPItemSchema = new Schema<USPItem>({
  cardNumber: { type: Number },
  icon: { type: String },
  title: { type: String, required: true },
  content: { type: String, required: true },
  bgColor: { type: String },
});

const USPSectionSchema = new Schema<IUSPSection>({
  name: { type: String, required: true },
  heading: { type: String, required: true },
  buttonText: { type: String },
  buttonLink: { type: String },
  usps: { type: [USPItemSchema], default: [] },
}, { timestamps: true });

export default (mongoose.models.USPSection as mongoose.Model<IUSPSection>) ||
  mongoose.model<IUSPSection>("USPSection", USPSectionSchema);
