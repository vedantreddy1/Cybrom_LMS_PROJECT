// models/Program.ts
import { Schema, model, models, Document } from "mongoose";

export interface IType {
  title: string;
  description?: string;
  slug: string;
  urlslug: string;
  imageUrl?: string;
}

export interface ISubprogram {
  title: string;
  description?: string;
  slug: string;
  imageUrl?: string;
  bgColor?: string;
  buttonText?: string;
  types: IType[];
}

export interface IShortTermProgram {
  title: string;
  description?: string;
  slug: string;
  urlslug: string;
}

export interface IProgram extends Document {
  title: string;
  description?: string;
  slug: string;
  subprograms: ISubprogram[];
  shorttermprograms: IShortTermProgram[];
}

// ----------------- TYPE SCHEMA -----------------
const typeSchema = new Schema<IType>({
  title: { type: String},
  description: { type: String },
  slug: { type: String},
  urlslug: { type: String},
  imageUrl: { type: String, default: "" },
});

// ----------------- SUBPROGRAM SCHEMA -----------------
const subprogramSchema = new Schema<ISubprogram>({
  title: { type: String, required: true },
  description: String,
  slug: { type: String, required: true },
  imageUrl: { type: String, default: "" },   
  bgColor: { type: String, default: "#ffffff" }, 
  buttonText: { type: String, default: "Know More" }, 
  types: [typeSchema],
});

// ----------------- SHORT TERM PROGRAM SCHEMA -----------------
const shortTermProgramSchema = new Schema<IShortTermProgram>({
  title: { type: String, required: true },
  description: String,
  slug: { type: String, required: true },
  urlslug: { type: String, required: true },
});

// ----------------- PROGRAM SCHEMA -----------------
const programSchema = new Schema<IProgram>(
  {
    title: { type: String, required: true },
    description: String,
    slug: { type: String, required: true, unique: true },
    subprograms: [subprogramSchema],
    shorttermprograms: [shortTermProgramSchema],
  },
  { timestamps: true }
);

// ----------------- VALIDATIONS -----------------
programSchema.pre("validate", function (next) {
  const program = this as any;

  // ✅ Validate subprogram slugs + type slugs
  if (program.subprograms && program.subprograms.length > 0) {
    const seenSubSlugs = new Set();
    for (const sub of program.subprograms) {
      if (seenSubSlugs.has(sub.slug)) {
        return next(new Error(`Duplicate subprogram slug "${sub.slug}" inside program.`));
      }
      seenSubSlugs.add(sub.slug);

      if (sub.types && sub.types.length > 0) {
        const seenTypeSlugs = new Set();
        const seenTypeUrlSlugs = new Set();
        for (const t of sub.types) {
          if (seenTypeSlugs.has(t.slug)) {
            return next(new Error(`Duplicate type slug "${t.slug}" inside subprogram "${sub.slug}".`));
          }
          seenTypeSlugs.add(t.slug);

          if (seenTypeUrlSlugs.has(t.urlslug)) {
            return next(new Error(`Duplicate type urlslug "${t.urlslug}" inside subprogram "${sub.slug}".`));
          }
          seenTypeUrlSlugs.add(t.urlslug);
        }
      }
    }
  }

  // ✅ Validate short-term program slugs & urlslugs
  if (program.shorttermprograms && program.shorttermprograms.length > 0) {
    const seenShortSlugs = new Set();
    const seenShortUrlSlugs = new Set();

    for (const short of program.shorttermprograms) {
      if (seenShortSlugs.has(short.slug)) {
        return next(new Error(`Duplicate short term program slug "${short.slug}" inside program.`));
      }
      seenShortSlugs.add(short.slug);

      if (seenShortUrlSlugs.has(short.urlslug)) {
        return next(new Error(`Duplicate short term program urlslug "${short.urlslug}" inside program.`));
      }
      seenShortUrlSlugs.add(short.urlslug);
    }
  }

  next();
});

const Program = models.Program || model<IProgram>("Program", programSchema);
export default Program;
