// // // app/[...slug]/utils.ts
// // import Program from "@/models/Program";
// // import { connectDB } from "@/lib/db";

// // // Helper to convert Mongo objects to plain JSON
// // function serializeMongoDoc(doc: any) {
// //   if (!doc) return null;

// //   const serialized = {
// //     ...doc,
// //     _id: doc._id?.toString(),
// //     createdAt: doc.createdAt?.toISOString(),
// //     updatedAt: doc.updatedAt?.toISOString(),
// //   };

// //   // Recursively serialize subprograms/types if they exist
// //   if (serialized.subprograms) {
// //     serialized.subprograms = serialized.subprograms.map(serializeMongoDoc);
// //   }

// //   if (serialized.types) {
// //     serialized.types = serialized.types.map(serializeMongoDoc);
// //   }

// //   return serialized;
// // }

// // function normalizeSlug(input: string | undefined | null): string {
// //   return (input ?? "")
// //     .toString()
// //     .trim()
// //     .replace(/^\/+/, "")
// //     .replace(/\/+$/, "");
// // }

// // // Fetch program/subprogram/type based on slug
// // export async function fetchMatchedContent(slug: string) {

// //   await connectDB();

// //   const normalizedInput = normalizeSlug(slug);
// //   const programs = await Program.find().lean();

// //   for (const program of programs) {
// //     if (normalizeSlug(program.slug) === normalizedInput) {
// //       return { type: "program", data: serializeMongoDoc(program) };
// //     }

// //     for (const sub of program.subprograms || []) {
// //       if (normalizeSlug(sub.slug) === normalizedInput) {
// //         return { type: "subprogram", data: serializeMongoDoc(sub) };
// //       }

// //       // for (const t of sub.types || []) {
// //       //   if (normalizeSlug(t.urlslug) === normalizedInput) {
// //       //     return { type: "type", data: serializeMongoDoc(t) };
// //       //   }
// //       // }
// //       for (const t of sub.types || []) {
// //         if (normalizeSlug(t.urlslug) === normalizedInput) {
// //           console.log("MATCHED TYPE", {
// //             title: t.title,
// //             slug: t.slug,
// //             urlslug: t.urlslug,
// //             id: t._id?.toString(),
// //           });

// //           return {
// //             type: "type",
// //             data: serializeMongoDoc(t),
// //             context: {
// //               programSlug: program.slug,
// //               subprogramsSlug: sub.slug,
// //               typeSlug: t.urlslug,
// //             },
// //           };
          
// //         }
// //       }
// //     }
// //   }
// //   // console.time("fetchMoundata")
// //   return null;
// // }

// // app/[...slug]/utils.ts

// import Program from "@/models/Program";
// import { connectDB } from "@/lib/db";

// // Helper to convert Mongo objects to plain JSON
// function serializeMongoDoc(doc: any) {
//   if (!doc) return null;

//   const serialized = {
//     ...doc,
//     _id: doc._id?.toString(),
//     createdAt: doc.createdAt?.toISOString(),
//     updatedAt: doc.updatedAt?.toISOString(),
//   };

//   // Recursively serialize subprograms
//   if (serialized.subprograms) {
//     serialized.subprograms =
//       serialized.subprograms.map(serializeMongoDoc);
//   }

//   // Recursively serialize types
//   if (serialized.types) {
//     serialized.types =
//       serialized.types.map(serializeMongoDoc);
//   }

//   // Recursively serialize short-term programs
//   if (serialized.shorttermprograms) {
//     serialized.shorttermprograms =
//       serialized.shorttermprograms.map(serializeMongoDoc);
//   }

//   return serialized;
// }

// function normalizeSlug(
//   input: string | undefined | null
// ): string {
//   return (input ?? "")
//     .toString()
//     .trim()
//     .replace(/^\/+/, "")
//     .replace(/\/+$/, "");
// }

// // Fetch program / subprogram / type / short-term program
// // based on slug
// export async function fetchMatchedContent(slug: string) {
//   await connectDB();

//   const normalizedInput = normalizeSlug(slug);

//   const programs = await Program.find().lean();

//   for (const program of programs) {

//     // ============================================
//     // PROGRAM
//     // ============================================

//     if (
//       normalizeSlug(program.slug) === normalizedInput
//     ) {
//       return {
//         type: "program",
//         data: serializeMongoDoc(program),
//       };
//     }

//     // ============================================
//     // SUBPROGRAM
//     // ============================================

//     for (const sub of program.subprograms || []) {

//       if (
//         normalizeSlug(sub.slug) === normalizedInput
//       ) {
//         return {
//           type: "subprogram",
//           data: serializeMongoDoc(sub),
//         };
//       }

//       // ============================================
//       // TYPE
//       // ============================================

//       for (const t of sub.types || []) {

//         if (
//           normalizeSlug(t.urlslug) === normalizedInput
//         ) {
//           console.log("MATCHED TYPE", {
//             title: t.title,
//             slug: t.slug,
//             urlslug: t.urlslug,
//             id: t._id?.toString(),
//           });

//           return {
//             type: "type",
//             data: serializeMongoDoc(t),

//             context: {
//               programSlug: program.slug,
//               subprogramsSlug: sub.slug,
//               typeSlug: t.urlslug,
//             },
//           };
//         }
//       }

//       // ============================================
//       // SHORT-TERM PROGRAM
//       // ============================================

//       for (const short of sub.shorttermprograms || []) {

//         if (
//           normalizeSlug(short.urlslug) === normalizedInput
//         ) {
//           console.log("MATCHED SHORT-TERM PROGRAM", {
//             title: short.title,
//             slug: short.slug,
//             urlslug: short.urlslug,
//             id: short._id?.toString(),
//           });

//           return {
//             type: "shortterm",
//             data: serializeMongoDoc(short),

//             context: {
//               programSlug: program.slug,
//               subprogramsSlug: sub.slug,
//               shorttermSlug: short.urlslug,
//             },
//           };
//         }
//       }
//     }
//   }

//   return null;
// }

import Program from "@/models/Program";
import { connectDB } from "@/lib/db";

// =====================================================
// SERIALIZE MONGOOSE DOCUMENT
// =====================================================

function serializeMongoDoc(doc: any) {
  if (!doc) return null;

  const serialized = {
    ...doc,

    _id: doc._id?.toString(),

    createdAt: doc.createdAt?.toISOString(),

    updatedAt: doc.updatedAt?.toISOString(),
  };

  // Subprograms
  if (serialized.subprograms) {
    serialized.subprograms =
      serialized.subprograms.map(
        serializeMongoDoc,
      );
  }

  // Types
  if (serialized.types) {
    serialized.types =
      serialized.types.map(
        serializeMongoDoc,
      );
  }

  // Short-term programs
  if (serialized.shorttermprograms) {
    serialized.shorttermprograms =
      serialized.shorttermprograms.map(
        serializeMongoDoc,
      );
  }

  return serialized;
}

// =====================================================
// NORMALIZE SLUG
// =====================================================

function normalizeSlug(
  input: string | undefined | null,
): string {
  return (input ?? "")
    .toString()
    .trim()
    .replace(/^\/+/, "")
    .replace(/\/+$/, "");
}

// =====================================================
// FIND PROGRAM / SUBPROGRAM / TYPE / SHORTTERM
// =====================================================

export async function fetchMatchedContent(
  slug: string,
) {
  await connectDB();

  const normalizedInput =
    normalizeSlug(slug);

  const programs =
    await Program.find().lean();

  for (const program of programs) {
    // =================================================
    // PROGRAM
    // =================================================

    if (
      normalizeSlug(program.slug) ===
      normalizedInput
    ) {
      return {
        type: "program",
        data: serializeMongoDoc(program),
      };
    }

    for (const sub of program.subprograms || []) {
      // ===============================================
      // SUBPROGRAM
      // ===============================================

      if (
        normalizeSlug(sub.slug) ===
        normalizedInput
      ) {
        return {
          type: "subprogram",
          data: serializeMongoDoc(sub),
        };
      }

      // ===============================================
      // TYPE
      // ===============================================

      for (const t of sub.types || []) {
        if (
          normalizeSlug(t.urlslug) ===
          normalizedInput
        ) {
          console.log(
            "MATCHED TYPE",
            {
              title: t.title,
              slug: t.slug,
              urlslug: t.urlslug,
              id: t._id?.toString(),
            },
          );

          return {
            type: "type",

            data: serializeMongoDoc(t),

            context: {
              programSlug: program.slug,
              subprogramsSlug: sub.slug,
              typeSlug: t.urlslug,
            },
          };
        }
      }

      // ===============================================
      // SHORT-TERM PROGRAM
      // ===============================================

      for (
        const short of
        sub.shorttermprograms || []
      ) {
        if (
          normalizeSlug(short.urlslug) ===
          normalizedInput
        ) {
          console.log(
            "MATCHED SHORT-TERM PROGRAM",
            {
              title: short.title,
              slug: short.slug,
              urlslug: short.urlslug,
              id: short._id?.toString(),
            },
          );

          return {
            type: "shortterm",

            data: serializeMongoDoc(short),

            context: {
              programSlug: program.slug,

              subprogramsSlug: sub.slug,

              shorttermSlug:
                short.urlslug,
            },
          };
        }
      }
    }
  }

  return null;
}