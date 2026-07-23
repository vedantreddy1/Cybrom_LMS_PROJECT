// // /api/blog/page-options/route.ts

// import { NextResponse } from "next/server";
// import { connectDB } from "@/lib/db";
// import Program from "@/models/Program";

// export async function GET() {
//   await connectDB();

//   const programs = await Program.find();

//   const programOptions = programs.map((p) => ({
//     title: p.title,
//     slug: p.slug,
//   }));

//   const subprogramOptions = programs.flatMap((p) =>
//     p.subprograms.map((s:any) => ({
//       title: s.title,
//       slug: s.slug,
//     })),
//   );

//   const typeOptions = programs.flatMap((p) =>
//     p.subprograms.flatMap((s:any) =>
//       s.types.map((t:any) => ({
//         title: t.title,
//         slug: t.slug,
//       })),
//     ),
//   );

//   return NextResponse.json({
//     programs: programOptions,
//     subprograms: subprogramOptions,
//     types: typeOptions,
//   });
// }

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Program from "@/models/Program";

export async function GET() {
  await connectDB();

  const programs = await Program.find().lean();

  const programOptions = programs.map((program: any) => ({
    title: program.title,
    slug: program.slug,

    subprograms: (program.subprograms || []).map((sub: any) => ({
      title: sub.title,
      slug: sub.slug,

      types: (sub.types || []).map((type: any) => ({
        title: type.title,
        slug: type.slug,
      })),
    })),
  }));

  return NextResponse.json({
    programs: programOptions,
  });
}