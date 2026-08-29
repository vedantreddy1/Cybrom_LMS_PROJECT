
// import { NextRequest, NextResponse } from "next/server";
// import { resolveCourseDetails } from "@/lib/courseResolver";

// export async function GET(req: NextRequest) {
//   try {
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

//     const result = await resolveCourseDetails(
//       programSlug,
//       subprogramSlug,
//       typeSlug,
      
//     );

//     return NextResponse.json(result || {});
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

    // Type page
    const typeSlug = searchParams.get("type");

    // Short-term page
    const shorttermSlug = searchParams.get("shortterm");

    if (!programSlug || !subprogramSlug) {
      return NextResponse.json(
        { error: "Missing program or subprogram" },
        { status: 400 },
      );
    }

    if (!typeSlug && !shorttermSlug) {
      return NextResponse.json(
        { error: "Missing type or shortterm slug" },
        { status: 400 },
      );
    }

    const result = await resolveCourseDetails(
      programSlug,
      subprogramSlug,
      typeSlug || shorttermSlug!,
    );

    return NextResponse.json(result || {});
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 },
    );
  }
}