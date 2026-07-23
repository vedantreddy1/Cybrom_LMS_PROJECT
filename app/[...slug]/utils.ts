// app/[...slug]/utils.ts
import Program from "@/models/Program";
import { connectDB } from "@/lib/db";

// Helper to convert Mongo objects to plain JSON
function serializeMongoDoc(doc: any) {
  if (!doc) return null;

  const serialized = {
    ...doc,
    _id: doc._id?.toString(),
    createdAt: doc.createdAt?.toISOString(),
    updatedAt: doc.updatedAt?.toISOString(),
  };

  // Recursively serialize subprograms/types if they exist
  if (serialized.subprograms) {
    serialized.subprograms = serialized.subprograms.map(serializeMongoDoc);
  }

  if (serialized.types) {
    serialized.types = serialized.types.map(serializeMongoDoc);
  }

  return serialized;
}

function normalizeSlug(input: string | undefined | null): string {
  return (input ?? "")
    .toString()
    .trim()
    .replace(/^\/+/, "")
    .replace(/\/+$/, "");
}
// console.time("fetchMatchedContent");
// Fetch program/subprogram/type based on slug
export async function fetchMatchedContent(slug: string) {
  // console.time("fetchMatchedContent");
  await connectDB();

  const normalizedInput = normalizeSlug(slug);
  const programs = await Program.find().lean();

  for (const program of programs) {
    if (normalizeSlug(program.slug) === normalizedInput) {
      return { type: "program", data: serializeMongoDoc(program) };
    }

    for (const sub of program.subprograms || []) {
      if (normalizeSlug(sub.slug) === normalizedInput) {
        return { type: "subprogram", data: serializeMongoDoc(sub) };
      }

      // for (const t of sub.types || []) {
      //   if (normalizeSlug(t.urlslug) === normalizedInput) {
      //     return { type: "type", data: serializeMongoDoc(t) };
      //   }
      // }
      for (const t of sub.types || []) {
        if (normalizeSlug(t.urlslug) === normalizedInput) {
          console.log("MATCHED TYPE", {
            title: t.title,
            slug: t.slug,
            urlslug: t.urlslug,
            id: t._id?.toString(),
          });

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
    }
  }
  console.timeEnd("fetchMatchedContent");
  return null;
}
