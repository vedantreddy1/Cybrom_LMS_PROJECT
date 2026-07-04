import { Schema, model, models } from "mongoose";

export interface IType {
  title: string;
  description?: string;
  slug: string;
  urlslug: string;
}

const typeSchema = new Schema<IType>(
  {
    title: { type: String, required: true, trim: true },
    description: String,
    slug: { type: String, required: true, unique: true, lowercase: true },
    urlslug: { type: String, required: true, unique: true, lowercase: true },
  },
  { timestamps: true }
);

const Type = models.Type || model<IType>("Type", typeSchema);
export default Type;
