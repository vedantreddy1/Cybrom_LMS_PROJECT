import { Schema, Document } from "mongoose";
import { IType } from "./Type";

export interface ISubprogram {
  title: string;
  slug: string;
  description?: string;
  types: IType[];
}

export interface ISubprogramDoc extends ISubprogram, Document {}

const SubprogramSchema = new Schema<ISubprogram>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, lowercase: true }, // uniqueness checked in ProgramSchema
    description: String,
    types: [
      new Schema(
        {
          title: { type: String, trim: true },
          slug: { type: String, required: true, lowercase: true },
          urlslug: { type: String, required: true, lowercase: true },
          description: String,
        },
        { _id: false }
      ),
    ],
  },
  { _id: false }
);

// ✅ Prevent duplicate type slugs inside subprogram
SubprogramSchema.pre("save", function (next) {
  const typeSlugs = new Set();
  for (const t of this.types) {
    const slug = t.slug.toLowerCase();
    if (typeSlugs.has(slug)) {
      return next(new Error(`Duplicate type slug in subprogram: ${slug}`));
    }
    typeSlugs.add(slug);
  }
  next();
});

export default SubprogramSchema;
