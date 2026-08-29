// // models/Program.ts
// import { Schema, model, models, Document } from "mongoose";

// export interface IType {
//   title: string;
//   description?: string;
//   slug: string;
//   urlslug: string;
//   imageUrl?: string;
// }

// // export interface ISubprogram {
// //   title: string;
// //   description?: string;
// //   slug: string;
// //   imageUrl?: string;
// //   bgColor?: string;
// //   buttonText?: string;
// //   types: IType[];
// // }
// export interface ISubprogram {
//   title: string;
//   description?: string;
//   slug: string;
//   imageUrl?: string;
//   bgColor?: string;
//   buttonText?: string;
//   types: IType[];
//   shorttermprograms: IShortTermProgram[];
// }
// export interface IShortTermProgram {
//   title: string;
//   description?: string;
//   slug: string;
//   urlslug: string;
// }

// export interface IProgram extends Document {
//   title: string;
//   description?: string;
//   slug: string;
//   subprograms: ISubprogram[];
//   // shorttermprograms: IShortTermProgram[];
// }

// // ----------------- TYPE SCHEMA -----------------
// const typeSchema = new Schema<IType>({
//   title: { type: String },
//   description: { type: String },
//   slug: { type: String },
//   urlslug: { type: String },
//   imageUrl: { type: String, default: "" },
// });
// // ----------------- SHORT TERM PROGRAM SCHEMA -----------------
// const shortTermProgramSchema = new Schema<IShortTermProgram>({
//   title: { type: String, required: true },
//   description: String,
//   slug: { type: String, required: true },
//   urlslug: { type: String, required: true },
// });
// // ----------------- SUBPROGRAM SCHEMA -----------------
// // const subprogramSchema = new Schema<ISubprogram>({
// //   title: { type: String, required: true },
// //   description: String,
// //   slug: { type: String, required: true },
// //   imageUrl: { type: String, default: "" },   
// //   bgColor: { type: String, default: "#ffffff" }, 
// //   buttonText: { type: String, default: "Know More" }, 
// //   types: [typeSchema],
// // });
// const subprogramSchema = new Schema<ISubprogram>({
//   title: { type: String, required: true },
//   description: String,
//   slug: { type: String, required: true },
//   imageUrl: { type: String, default: "" },
//   bgColor: { type: String, default: "#ffffff" },
//   buttonText: { type: String, default: "Know More" },

//   types: [typeSchema],

//   shorttermprograms: {
//     type: [shortTermProgramSchema],
//     default: [],
//   },
// });


// // ----------------- PROGRAM SCHEMA -----------------
// const programSchema = new Schema<IProgram>(
//   {
//     title: { type: String, required: true },
//     description: String,
//     slug: { type: String, required: true, unique: true },
//     subprograms: [subprogramSchema],
//     // shorttermprograms: [shortTermProgramSchema],
//   },
//   { timestamps: true }
// );

// // ----------------- VALIDATIONS -----------------
// programSchema.pre("validate", function (next) {
//   const program = this as any;

//   // ✅ Validate subprogram slugs + type slugs
//   if (program.subprograms && program.subprograms.length > 0) {
//     const seenSubSlugs = new Set();
//     for (const sub of program.subprograms) {
//       // if (seenSubSlugs.has(sub.slug)) {
//       //   return next(new Error(`Duplicate subprogram slug "${sub.slug}" inside program.`));
//       // }
//       // seenSubSlugs.add(sub.slug);

//       // if (sub.types && sub.types.length > 0) {
//       //   const seenTypeSlugs = new Set();
//       //   const seenTypeUrlSlugs = new Set();
//       //   for (const t of sub.types) {
//       //     if (seenTypeSlugs.has(t.slug)) {
//       //       return next(new Error(`Duplicate type slug "${t.slug}" inside subprogram "${sub.slug}".`));
//       //     }
//       //     seenTypeSlugs.add(t.slug);

//       //     if (seenTypeUrlSlugs.has(t.urlslug)) {
//       //       return next(new Error(`Duplicate type urlslug "${t.urlslug}" inside subprogram "${sub.slug}".`));
//       //     }
//       //     seenTypeUrlSlugs.add(t.urlslug);
//       //   }
//       // }
//       if (sub.shorttermprograms && sub.shorttermprograms.length > 0) {
//         const seenShortSlugs = new Set();
//         const seenShortUrlSlugs = new Set();

//         for (const short of sub.shorttermprograms) {
//           if (seenShortSlugs.has(short.slug)) {
//             return next(
//               new Error(
//                 `Duplicate short term program slug "${short.slug}" inside subprogram "${sub.slug}".`
//               )
//             );
//           }

//           seenShortSlugs.add(short.slug);

//           if (seenShortUrlSlugs.has(short.urlslug)) {
//             return next(
//               new Error(
//                 `Duplicate short term program urlslug "${short.urlslug}" inside subprogram "${sub.slug}".`
//               )
//             );
//           }

//           seenShortUrlSlugs.add(short.urlslug);
//         }
//       }
//     }
//   }

//   // ✅ Validate short-term program slugs & urlslugs
//   if (program.shorttermprograms && program.shorttermprograms.length > 0) {
//     const seenShortSlugs = new Set();
//     const seenShortUrlSlugs = new Set();

//     for (const short of program.shorttermprograms) {
//       if (seenShortSlugs.has(short.slug)) {
//         return next(new Error(`Duplicate short term program slug "${short.slug}" inside program.`));
//       }
//       seenShortSlugs.add(short.slug);

//       if (seenShortUrlSlugs.has(short.urlslug)) {
//         return next(new Error(`Duplicate short term program urlslug "${short.urlslug}" inside program.`));
//       }
//       seenShortUrlSlugs.add(short.urlslug);
//     }
//   }

//   next();
// });

// const Program = models.Program || model<IProgram>("Program", programSchema);
// export default Program;
import { Schema, model, models, Document } from "mongoose";

export interface IType {
  title: string;
  description?: string;
  slug: string;
  urlslug: string;
  imageUrl?: string;
}

export interface IShortTermProgram {
  title: string;
  description?: string;
  slug: string;
  urlslug: string;
}

export interface ISubprogram {
  title: string;
  description?: string;
  slug: string;
  imageUrl?: string;
  bgColor?: string;
  buttonText?: string;

  // Types belonging to this subprogram
  types: IType[];

  // Short-term programs belonging to this subprogram
  shorttermprograms: IShortTermProgram[];
}

export interface IProgram extends Document {
  title: string;
  description?: string;
  slug: string;

  subprograms: ISubprogram[];
}

// ----------------- TYPE SCHEMA -----------------

const typeSchema = new Schema<IType>({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
  },

  slug: {
    type: String,
    required: true,
  },

  urlslug: {
    type: String,
    required: true,
  },

  imageUrl: {
    type: String,
    default: "",
  },
});

// ----------------- SHORT TERM PROGRAM SCHEMA -----------------

const shortTermProgramSchema = new Schema<IShortTermProgram>({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
  },

  slug: {
    type: String,
    required: true,
  },

  urlslug: {
    type: String,
    required: true,
  },
});

// ----------------- SUBPROGRAM SCHEMA -----------------

const subprogramSchema = new Schema<ISubprogram>({
  title: {
    type: String,
    required: true,
  },

  description: String,

  slug: {
    type: String,
    required: true,
  },

  imageUrl: {
    type: String,
    default: "",
  },

  bgColor: {
    type: String,
    default: "#ffffff",
  },

  buttonText: {
    type: String,
    default: "Know More",
  },

  // Existing types
  types: {
    type: [typeSchema],
    default: [],
  },

  // NEW: Short-term programs inside subprogram
  shorttermprograms: {
    type: [shortTermProgramSchema],
    default: [],
  },
});

// ----------------- PROGRAM SCHEMA -----------------

const programSchema = new Schema<IProgram>(
  {
    title: {
      type: String,
      required: true,
    },

    description: String,

    slug: {
      type: String,
      required: true,
      unique: true,
    },

    subprograms: {
      type: [subprogramSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// ----------------- VALIDATIONS -----------------

programSchema.pre("validate", function (next) {
  const program = this as any;

  // -----------------------------------------
  // Validate subprograms
  // -----------------------------------------

  if (program.subprograms && program.subprograms.length > 0) {
    const seenSubSlugs = new Set();

    for (const sub of program.subprograms) {
      // Duplicate subprogram slug
      if (seenSubSlugs.has(sub.slug)) {
        return next(
          new Error(
            `Duplicate subprogram slug "${sub.slug}" inside program.`
          )
        );
      }

      seenSubSlugs.add(sub.slug);

      // -----------------------------------------
      // Validate Types
      // -----------------------------------------

      if (sub.types && sub.types.length > 0) {
        const seenTypeSlugs = new Set();
        const seenTypeUrlSlugs = new Set();

        for (const t of sub.types) {
          if (seenTypeSlugs.has(t.slug)) {
            return next(
              new Error(
                `Duplicate type slug "${t.slug}" inside subprogram "${sub.slug}".`
              )
            );
          }

          seenTypeSlugs.add(t.slug);

          if (seenTypeUrlSlugs.has(t.urlslug)) {
            return next(
              new Error(
                `Duplicate type urlslug "${t.urlslug}" inside subprogram "${sub.slug}".`
              )
            );
          }

          seenTypeUrlSlugs.add(t.urlslug);
        }
      }

      // -----------------------------------------
      // Validate Short-Term Programs
      // -----------------------------------------

      if (
        sub.shorttermprograms &&
        sub.shorttermprograms.length > 0
      ) {
        const seenShortSlugs = new Set();
        const seenShortUrlSlugs = new Set();

        for (const short of sub.shorttermprograms) {
          if (seenShortSlugs.has(short.slug)) {
            return next(
              new Error(
                `Duplicate short term program slug "${short.slug}" inside subprogram "${sub.slug}".`
              )
            );
          }

          seenShortSlugs.add(short.slug);

          if (seenShortUrlSlugs.has(short.urlslug)) {
            return next(
              new Error(
                `Duplicate short term program urlslug "${short.urlslug}" inside subprogram "${sub.slug}".`
              )
            );
          }

          seenShortUrlSlugs.add(short.urlslug);
        }
      }
    }
  }

  next();
});

// ----------------- MODEL -----------------

const Program =
  models.Program || model<IProgram>("Program", programSchema);

export default Program;