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
import { resolveCourseDetails } from "@/lib/courseResolver";

export async function GET(req: NextRequest) {
  try {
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

    const result = await resolveCourseDetails(
      programSlug,
      subprogramSlug,
      typeSlug,
      
    );

    return NextResponse.json(result || {});
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}