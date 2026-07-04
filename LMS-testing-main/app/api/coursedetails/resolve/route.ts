// import { NextRequest, NextResponse } from "next/server";
// import Program from "@/models/Program";
// import Coursedetails from "@/models/Coursedetails";
// import { ensureDb } from "@/lib/api/db";

// export async function GET(req: NextRequest) {
//   try {
//     await ensureDb();

//     const { searchParams } = new URL(req.url);

//     const programSlug = searchParams.get("program");
//     const subprogramSlug = searchParams.get("subprogram");
//     const typeSlug = searchParams.get("type");

//     if (!programSlug || !subprogramSlug || !typeSlug) {
//       return NextResponse.json(
//         { error: "Missing parameters" },
//         { status: 400 },
//       );
//     }

//     const program = await Program.findOne({
//       slug: programSlug,
//     });

//     if (!program) {
//       return NextResponse.json({ error: "Program not found" }, { status: 404 });
//     }

//     // NEW DATA
//     let courseDetails = await Coursedetails.findOne({
//       program: program._id,
//       subprogramSlug: subprogramSlug,
//       typeSlug: typeSlug,
//     });

//     // FALLBACK FOR OLD 13 RECORDS
//     if (!courseDetails) {
//       courseDetails = await Coursedetails.findOne({
//         type: typeSlug,
//       });
//     }

//     return NextResponse.json(courseDetails || {});
//   } catch (error: any) {
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }
import { NextRequest, NextResponse } from "next/server";
import Program from "@/models/Program";
import Coursedetails from "@/models/Coursedetails";
import { ensureDb } from "@/lib/api/db";

export async function GET(req: NextRequest) {
  try {
    await ensureDb();

    const { searchParams } = new URL(req.url);

    const programSlug = searchParams.get("program");
    const subprogramSlug = searchParams.get("subprogram");
    const typeSlug = searchParams.get("type");

    if (!programSlug || !subprogramSlug || !typeSlug) {
      return NextResponse.json(
        { error: "Missing parameters" },
        { status: 400 },
      );
    }

    const program = await Program.findOne({
      slug: programSlug,
    });

    if (!program) {
      return NextResponse.json({ error: "Program not found" }, { status: 404 });
    }

    // ==========================
    // NEW DATA LOOKUP
    // ==========================
    let courseDetails = await Coursedetails.findOne({
      program: program._id,
      subprogramSlug,
      typeSlug,
    });

    if (courseDetails) {
      return NextResponse.json(courseDetails);
    }

    // ==========================
    // LEGACY DATA LOOKUP
    // ==========================

    const subprogram = program.subprograms?.find(
      (s: any) => s.slug === subprogramSlug,
    );

    if (!subprogram) {
      return NextResponse.json(
        { error: "Subprogram not found" },
        { status: 404 },
      );
    }

    const type = subprogram.types?.find((t: any) => t.urlslug === typeSlug);
const LEGACY_TYPE_MAPPING: Record<string, string[]> = {
  "data-science-course": ["full-stack-data-science-with-ai-course"],

  "advanced-certification": ["full-stack-data-science-gen-ai-course"],

  "advanced-certification-gen-ai": ["full-stack-data-science-gen-ai-course"],

  "data-science-with-ai-and-ml-course": [
    "full-stack-data-science-gen-ai-course",
  ],

  "advance-certification-in-data-analytics-course": [
    "advance-certification-in-data-analytics-course",
  ],
};
    if (!type) {
      return NextResponse.json({ error: "Type not found" }, { status: 404 });
    }

    // Old CourseDetails documents store value in `type`
    // Example:
    // full-stack-python-course
    // full-stack-gen-ai-course

    // courseDetails = await Coursedetails.findOne({
    //   type: type.slug,
    // });

  //  courseDetails = await Coursedetails.findOne({
  //    $or: [{ type: type.slug }, { type: type.urlslug }],
  //  });
  const lookupValues = [
    type.slug,
    type.urlslug,
    ...(LEGACY_TYPE_MAPPING[type.urlslug] || []),
  ];

  console.log("LOOKUP VALUES", lookupValues);

  courseDetails = await Coursedetails.findOne({
    type: {
      $in: lookupValues,
    },
  });

    return NextResponse.json(courseDetails || {});
  } catch (error: any) {
    console.error(error);

    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}