import mongoose, { Schema, Document, model } from "mongoose";

export interface IPolicy extends Document {
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

const PolicySchema = new Schema<IPolicy>(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Policy || model<IPolicy>("Policy", PolicySchema);
