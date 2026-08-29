// import { NextRequest, NextResponse } from "next/server";
// import Coursedetails from "@/models/Coursedetails";
// import { ensureDb } from "@/lib/api/db";
// import mongoose from "mongoose";
// import Program from "@/models/Program"; // your Program model
// // // export async function GET() {
// // //   await ensureDb();
// // //   const courses = await Coursedetails.find().populate("program").exec();
// // //   console.log(courses);
// // //   return NextResponse.json(courses);
// // // }
// // export async function GET() {
// //   await ensureDb();

// //   const courses = await Coursedetails.find().populate("program").lean();

// //   const result = courses.map((course: any) => {
// //     const program = course.program;

// //     // ✅ Use stored value if present
// //     let subprogramTitle = course.subprograms || "—";

// //     // ✅ Only derive for old records
// //     if (subprogramTitle === "—" && program?.subprograms?.length) {
// //       for (const sub of program.subprograms) {
// //         const match = sub.types.find(
// //           (t: any) => t.slug === course.type || t.urlslug === course.type,
// //         );

// //         if (match) {
// //           subprogramTitle = sub.title;
// //           break;
// //         }
// //       }
// //     }

// //     return {
// //       ...course,
// //       programTitle: program?.title ?? "—",
// //       subprogramTitle,
// //     };
// //   });

// //   return NextResponse.json(result);
// // }
// // // export async function POST(req: NextRequest) {
// // //   try {
// // //     await ensureDb();
    

// // //     const data = await req.json();
// // //     console.log(data);

// // //     // --- Validate ---
// // //     if (!data.type)
// // //       return NextResponse.json({ error: "Type is required" }, { status: 400 });
// // //     if (!data.program)
// // //       return NextResponse.json(
// // //         { error: "Program is required" },
// // //         { status: 400 },
// // //       );
// // //     if (
// // //       !data.courses ||
// // //       !Array.isArray(data.courses) ||
// // //       data.courses.length === 0
// // //     )
// // //       return NextResponse.json(
// // //         { error: "At least one course is required" },
// // //         { status: 400 },
// // //       );

// // //     let programId;
// // //     let typeId;

// // //     // --- Resolve program ---
// // //     if (mongoose.Types.ObjectId.isValid(data.program)) {
// // //       programId = new mongoose.Types.ObjectId(data.program);
// // //     } else {
// // //       const programDoc = await Program.findOne({ slug: data.program });
// // //       if (!programDoc)
// // //         return NextResponse.json(
// // //           { error: "Program not found" },
// // //           { status: 404 },
// // //         );
// // //       programId = programDoc._id;
// // //     }

// // //     // --- Validate subprogram & type ---
// // //     const programDoc = await Program.findById(programId);

// // //     const subprogramDoc = programDoc?.subprograms?.find(
// // //       (s: any) => s.slug === data.subprogram,
// // //     );

// // //     if (!subprogramDoc) {
// // //       return NextResponse.json(
// // //         { error: "Invalid subprogram" },
// // //         { status: 400 },
// // //       );
// // //     }

// // //     const typeDoc = subprogramDoc.types?.find(
// // //       (t: any) => t.urlslug === data.type,
// // //     );

// // //     if (!typeDoc) {
// // //       return NextResponse.json({ error: "Invalid type" }, { status: 400 });
// // //     }

// // //     // --- Resolve typeId (optional) ----
// // //     if (data.typeId) {
// // //       if (mongoose.Types.ObjectId.isValid(data.typeId)) {
// // //         typeId = new mongoose.Types.ObjectId(data.typeId);
// // //       } else {
// // //         const programDoc = await Program.findById(programId);
// // //         const typeDoc = programDoc?.subprograms?.find(
// // //           (s: any) => s.slug === data.typeId,
// // //         );
// // //         if (!typeDoc)
// // //           return NextResponse.json(
// // //             { error: "Type not found" },
// // //             { status: 404 },
// // //           );
// // //         typeId = typeDoc._id;
// // //       }
// // //     }

// // //     // --- Final Payload ---
// // //     const payload = {
// // //       type: data.type,
// // //       // subprogramId: subprogramDoc._id,
// // //       // typeId,
// // //       // typeId: typeDoc._id,
// // //       subprograms: data.subprogram,
// // //       program: programId,
// // //       courses: data.courses, // entire array
// // //       imageBanner: data.imageBanner || "",
// // //     };

// // //     const exists = await Coursedetails.findOne({
// // //       program: programId,
// // //       subprograms: data.subprogram,
// // //       type: data.type,
// // //     });

// // //     if (exists) {
// // //       return NextResponse.json(
// // //         {
// // //           error:
// // //             "CourseDetails already exists for this Program/Subprogram/Type",
// // //         },
// // //         { status: 409 },
// // //       );
// // //     }

// // //     const courseDoc = await Coursedetails.create(payload);

// // //     return NextResponse.json(courseDoc, { status: 201 });
// // //   } catch (err: any) {
// // //     console.error("========== COURSE ERROR ==========");
// // //     console.error(err);
// // //     console.error("MESSAGE:", err.message);

// // //     if (err.errors) {
// // //       console.error("VALIDATION ERRORS:", err.errors);
// // //     }

// // //     return NextResponse.json(
// // //       {
// // //         error: err.message,
// // //       },
// // //       { status: 500 },
// // //     );
// // //   }
// // // }


// // export async function POST(req: NextRequest) {
// //   try {
// //     await ensureDb();

// //     const data = await req.json();

// //     console.log("========== COURSE DETAILS POST ==========");
// //     console.log(data);

// //     // =====================================================
// //     // BASIC VALIDATION
// //     // =====================================================

// //     if (!data.program) {
// //       return NextResponse.json(
// //         { error: "Program is required" },
// //         { status: 400 }
// //       );
// //     }

// //     if (!data.subprogram) {
// //       return NextResponse.json(
// //         { error: "Subprogram is required" },
// //         { status: 400 }
// //       );
// //     }

// //     if (
// //       !data.courses ||
// //       !Array.isArray(data.courses) ||
// //       data.courses.length === 0
// //     ) {
// //       return NextResponse.json(
// //         { error: "At least one course is required" },
// //         { status: 400 }
// //       );
// //     }

// //     // =====================================================
// //     // TYPE / SHORT TERM
// //     // EXACTLY ONE MUST BE SELECTED
// //     // =====================================================

// //     const hasType = Boolean(data.type);
// //     const hasShortterm = Boolean(data.shorttermprogram);

// //     if (hasType && hasShortterm) {
// //       return NextResponse.json(
// //         {
// //           error:
// //             "Select either Type OR Short Term Program, not both",
// //         },
// //         { status: 400 }
// //       );
// //     }

// //     if (!hasType && !hasShortterm) {
// //       return NextResponse.json(
// //         {
// //           error:
// //             "Either Type or Short Term Program is required",
// //         },
// //         { status: 400 }
// //       );
// //     }

// //     // =====================================================
// //     // RESOLVE PROGRAM
// //     // =====================================================

// //     let programId;

// //     if (mongoose.Types.ObjectId.isValid(data.program)) {
// //       programId = new mongoose.Types.ObjectId(data.program);
// //     } else {
// //       const programDoc = await Program.findOne({
// //         slug: data.program,
// //       });

// //       if (!programDoc) {
// //         return NextResponse.json(
// //           { error: "Program not found" },
// //           { status: 404 }
// //         );
// //       }

// //       programId = programDoc._id;
// //     }

// //     // =====================================================
// //     // GET PROGRAM DOCUMENT
// //     // =====================================================

// //     const programDoc = await Program.findById(programId);

// //     if (!programDoc) {
// //       return NextResponse.json(
// //         { error: "Program not found" },
// //         { status: 404 }
// //       );
// //     }

// //     // =====================================================
// //     // FIND SUBPROGRAM
// //     // =====================================================

// //     const subprogramDoc = programDoc.subprograms?.find(
// //       (s: any) => s.slug === data.subprogram
// //     );

// //     if (!subprogramDoc) {
// //       return NextResponse.json(
// //         { error: "Invalid subprogram" },
// //         { status: 400 }
// //       );
// //     }

// //     // =====================================================
// //     // VARIABLES
// //     // =====================================================

// //     let typeValue = "";
// //     let shorttermValue = "";

// //     // =====================================================
// //     // TYPE COURSE
// //     // =====================================================

// //     if (hasType) {
// //       const typeDoc = subprogramDoc.types?.find(
// //         (t: any) =>
// //           t.urlslug === data.type ||
// //           t.slug === data.type
// //       );

// //       if (!typeDoc) {
// //         return NextResponse.json(
// //           { error: "Invalid type for this subprogram" },
// //           { status: 400 }
// //         );
// //       }

// //       typeValue = data.type;
// //     }

// //     // =====================================================
// //     // SHORT TERM COURSE
// //     // =====================================================

// //     if (hasShortterm) {
// //       const shorttermDoc =
// //         subprogramDoc.shorttermprograms?.find(
// //           (s: any) =>
// //             s.urlslug === data.shorttermprogram ||
// //             s.slug === data.shorttermprogram
// //         );

// //       if (!shorttermDoc) {
// //         return NextResponse.json(
// //           {
// //             error:
// //               "Invalid short term program for this subprogram",
// //           },
// //           { status: 400 }
// //         );
// //       }

// //       shorttermValue = data.shorttermprogram;
// //     }

// //     // =====================================================
// //     // CHECK DUPLICATE
// //     // =====================================================

// //     let exists;

// //     if (hasType) {
// //       exists = await Coursedetails.findOne({
// //         program: programId,
// //         subprograms: data.subprogram,
// //         type: typeValue,
// //         shorttermprogram: "",
// //       });
// //     }

// //     if (hasShortterm) {
// //       exists = await Coursedetails.findOne({
// //         program: programId,
// //         subprograms: data.subprogram,
// //         shorttermprogram: shorttermValue,
// //         type: "",
// //       });
// //     }

// //     if (exists) {
// //       return NextResponse.json(
// //         {
// //           error: hasType
// //             ? "CourseDetails already exists for this Program/Subprogram/Type"
// //             : "CourseDetails already exists for this Program/Subprogram/Short Term Program",
// //         },
// //         { status: 409 }
// //       );
// //     }

// //     // =====================================================
// //     // FINAL PAYLOAD
// //     // =====================================================

// //     const payload = {
// //       program: programId,

// //       subprograms: data.subprogram,

// //       // Only one of these contains a value
// //       type: typeValue,

// //       shorttermprogram: shorttermValue,

// //       // Keep this optional
// //       typeId: data.typeId || "",

// //       imageBanner: data.imageBanner || "",

// //       courses: data.courses,
// //     };

// //     console.log("========== FINAL COURSE PAYLOAD ==========");
// //     console.log(payload);

// //     // =====================================================
// //     // CREATE
// //     // =====================================================

// //     const courseDoc = await Coursedetails.create(payload);

// //     return NextResponse.json(courseDoc, {
// //       status: 201,
// //     });
// //   } catch (err: any) {
// //     console.error("========== COURSE ERROR ==========");
// //     console.error(err);
// //     console.error("MESSAGE:", err.message);

// //     if (err.errors) {
// //       console.error(
// //         "VALIDATION ERRORS:",
// //         err.errors
// //       );
// //     }

// //     return NextResponse.json(
// //       {
// //         error: err.message,
// //       },
// //       { status: 500 }
// //     );
// //   }
// // }


// export async function POST(req: NextRequest) {
//   try {
//     await ensureDb();

//     const data = await req.json();

//     console.log("========== COURSE DETAILS POST ==========");
//     console.log(data);

//     // =====================================================
//     // BASIC VALIDATION
//     // =====================================================

//     if (!data.program) {
//       return NextResponse.json(
//         { error: "Program is required" },
//         { status: 400 }
//       );
//     }

//     if (!data.subprogram) {
//       return NextResponse.json(
//         { error: "Subprogram is required" },
//         { status: 400 }
//       );
//     }

//     if (
//       !data.courses ||
//       !Array.isArray(data.courses) ||
//       data.courses.length === 0
//     ) {
//       return NextResponse.json(
//         { error: "At least one course is required" },
//         { status: 400 }
//       );
//     }

//     // =====================================================
//     // TYPE OR SHORT TERM PROGRAM
//     // EXACTLY ONE MUST BE SELECTED
//     // =====================================================

//     const hasType = Boolean(data.type);
//     const hasShortterm = Boolean(data.shorttermprogram);

//     if (hasType && hasShortterm) {
//       return NextResponse.json(
//         {
//           error:
//             "Select either Type OR Short Term Program, not both",
//         },
//         { status: 400 }
//       );
//     }

//     if (!hasType && !hasShortterm) {
//       return NextResponse.json(
//         {
//           error:
//             "Either Type or Short Term Program is required",
//         },
//         { status: 400 }
//       );
//     }

//     // =====================================================
//     // RESOLVE PROGRAM
//     // =====================================================

//     let programId;

//     if (mongoose.Types.ObjectId.isValid(data.program)) {
//       programId = new mongoose.Types.ObjectId(data.program);
//     } else {
//       const programDoc = await Program.findOne({
//         slug: data.program,
//       });

//       if (!programDoc) {
//         return NextResponse.json(
//           { error: "Program not found" },
//           { status: 404 }
//         );
//       }

//       programId = programDoc._id;
//     }

//     // =====================================================
//     // GET PROGRAM
//     // =====================================================

//     const programDoc = await Program.findById(programId);

//     if (!programDoc) {
//       return NextResponse.json(
//         { error: "Program not found" },
//         { status: 404 }
//       );
//     }

//     // =====================================================
//     // FIND SUBPROGRAM
//     // =====================================================

//     const subprogramDoc = programDoc.subprograms?.find(
//       (s: any) => s.slug === data.subprogram
//     );

//     if (!subprogramDoc) {
//       return NextResponse.json(
//         { error: "Invalid subprogram" },
//         { status: 400 }
//       );
//     }

//     // =====================================================
//     // VALUES
//     // =====================================================

//     let typeValue = "";
//     let shorttermValue = "";

//     // =====================================================
//     // TYPE
//     // =====================================================

//     if (hasType) {
//       const typeDoc = subprogramDoc.types?.find(
//         (t: any) =>
//           t.urlslug === data.type ||
//           t.slug === data.type
//       );

//       if (!typeDoc) {
//         return NextResponse.json(
//           {
//             error:
//               "Invalid type for this subprogram",
//           },
//           { status: 400 }
//         );
//       }

//       typeValue = data.type;
//     }

//     // =====================================================
//     // SHORT TERM PROGRAM
//     // =====================================================

//     if (hasShortterm) {
//       const shorttermDoc =
//         subprogramDoc.shorttermprograms?.find(
//           (s: any) =>
//             s.urlslug === data.shorttermprogram ||
//             s.slug === data.shorttermprogram
//         );

//       if (!shorttermDoc) {
//         return NextResponse.json(
//           {
//             error:
//               "Invalid short term program for this subprogram",
//           },
//           { status: 400 }
//         );
//       }

//       shorttermValue = data.shorttermprogram;
//     }

//     // =====================================================
//     // CHECK DUPLICATE
//     // =====================================================

//     let exists = null;

//     // -------------------------
//     // TYPE COURSE DUPLICATE
//     // -------------------------

//     if (hasType) {
//       exists = await Coursedetails.findOne({
//         program: programId,
//         subprograms: data.subprogram,
//         type: typeValue,
//       });
//     }

//     // -------------------------
//     // SHORT TERM DUPLICATE
//     // -------------------------

//     if (hasShortterm) {
//       exists = await Coursedetails.findOne({
//         program: programId,
//         subprograms: data.subprogram,
//         shorttermSlug: shorttermValue,
//       });
//     }

//     if (exists) {
//       return NextResponse.json(
//         {
//           error: hasType
//             ? "CourseDetails already exists for this Program/Subprogram/Type"
//             : "CourseDetails already exists for this Program/Subprogram/Short Term Program",
//         },
//         { status: 409 }
//       );
//     }

//     // =====================================================
//     // FINAL PAYLOAD
//     // =====================================================

//     const payload: any = {
//       program: programId,

//       subprograms: data.subprogram,

//       // Only ONE of these will contain a value
//       type: typeValue,

//       // IMPORTANT:
//       // Database field is shorttermSlug
//       shorttermSlug: shorttermValue,

//       imageBanner: data.imageBanner || "",

//       courses: data.courses,
//     };

//     // =====================================================
//     // TYPE ID
//     // ONLY ADD IT IF IT IS A REAL OBJECT ID
//     // =====================================================

//     if (
//       data.typeId &&
//       mongoose.Types.ObjectId.isValid(data.typeId)
//     ) {
//       payload.typeId = new mongoose.Types.ObjectId(
//         data.typeId
//       );
//     }

//     console.log(
//       "========== FINAL COURSE PAYLOAD =========="
//     );

//     console.log(payload);

//     // =====================================================
//     // CREATE
//     // =====================================================

//     const courseDoc =
//       await Coursedetails.create(payload);

//     return NextResponse.json(courseDoc, {
//       status: 201,
//     });
//   } catch (err: any) {
//     console.error(
//       "========== COURSE ERROR =========="
//     );

//     console.error(err);

//     console.error(
//       "MESSAGE:",
//       err.message
//     );

//     if (err.errors) {
//       console.error(
//         "VALIDATION ERRORS:",
//         err.errors
//       );
//     }

//     return NextResponse.json(
//       {
//         error: err.message,
//       },
//       { status: 500 }
//     );
//   }
// }

import { NextRequest, NextResponse } from "next/server";
import Coursedetails from "@/models/Coursedetails";
import { ensureDb } from "@/lib/api/db";
import mongoose from "mongoose";
import Program from "@/models/Program";


// ============================================================
// GET COURSE DETAILS
// ============================================================

export async function GET(req: NextRequest) {
  try {
    await ensureDb();

    const { searchParams } = new URL(req.url);

    const programSlug = searchParams.get("program");
    const subprogramSlug = searchParams.get("subprogram");
    const typeSlug = searchParams.get("type");
    const shorttermSlug = searchParams.get("shortterm");

    // ========================================================
    // IF THIS IS THE ADMIN LIST REQUEST
    // GET /api/coursedetails
    // ========================================================

    if (!programSlug && !subprogramSlug && !typeSlug && !shorttermSlug) {
      const courses = await Coursedetails
        .find()
        .populate("program")
        .lean();

      const result = courses.map((course: any) => {
        const program = course.program;

        let subprogramTitle = course.subprograms || "—";

        if (
          subprogramTitle === "—" &&
          program?.subprograms?.length
        ) {
          for (const sub of program.subprograms) {
            const match = sub.types?.find(
              (t: any) =>
                t.slug === course.type ||
                t.urlslug === course.type
            );

            if (match) {
              subprogramTitle = sub.title;
              break;
            }
          }

          // Also check short-term programs
          if (subprogramTitle === "—") {
            for (const sub of program.subprograms) {
              const match = sub.shorttermprograms?.find(
                (s: any) =>
                  s.slug === course.shorttermSlug ||
                  s.urlslug === course.shorttermSlug
              );

              if (match) {
                subprogramTitle = sub.title;
                break;
              }
            }
          }
        }

        return {
          ...course,
          programTitle: program?.title ?? "—",
          subprogramTitle,
        };
      });

      return NextResponse.json(result);
    }

    // ========================================================
    // COURSE RESOLVER REQUEST
    // ========================================================

    if (!programSlug || !subprogramSlug) {
      return NextResponse.json(
        {
          error: "Missing program or subprogram",
        },
        { status: 400 }
      );
    }

    if (!typeSlug && !shorttermSlug) {
      return NextResponse.json(
        {
          error: "Missing type or shortterm slug",
        },
        { status: 400 }
      );
    }

    // IMPORTANT:
    // We need to distinguish TYPE vs SHORT TERM.
    //
    // Don't blindly send both through the same resolver
    // unless your resolver supports both.

    const { resolveCourseDetails } =
      await import("@/lib/courseResolver");

    const result = await resolveCourseDetails(
      programSlug,
      subprogramSlug,
      typeSlug || shorttermSlug!
    );

    return NextResponse.json(result || {});

  } catch (error: any) {
    console.error("COURSE DETAILS GET ERROR:", error);

    return NextResponse.json(
      {
        error: error.message,
      },
      { status: 500 }
    );
  }
}


// ============================================================
// POST COURSE DETAILS
// ============================================================

export async function POST(req: NextRequest) {
  try {
    await ensureDb();

    const data = await req.json();

    console.log("========== COURSE DETAILS POST ==========");
    console.log(data);


    // ========================================================
    // BASIC VALIDATION
    // ========================================================

    if (!data.program) {
      return NextResponse.json(
        { error: "Program is required" },
        { status: 400 }
      );
    }

    if (!data.subprogram) {
      return NextResponse.json(
        { error: "Subprogram is required" },
        { status: 400 }
      );
    }

    if (
      !data.courses ||
      !Array.isArray(data.courses) ||
      data.courses.length === 0
    ) {
      return NextResponse.json(
        {
          error: "At least one course is required",
        },
        { status: 400 }
      );
    }


    // ========================================================
    // TYPE OR SHORT TERM
    // EXACTLY ONE
    // ========================================================

    const hasType = Boolean(
      data.type && data.type.trim()
    );

    const hasShortterm = Boolean(
      data.shorttermprogram &&
      data.shorttermprogram.trim()
    );


    if (hasType && hasShortterm) {
      return NextResponse.json(
        {
          error:
            "Select either Type OR Short Term Program, not both",
        },
        { status: 400 }
      );
    }

    if (!hasType && !hasShortterm) {
      return NextResponse.json(
        {
          error:
            "Either Type or Short Term Program is required",
        },
        { status: 400 }
      );
    }


    // ========================================================
    // RESOLVE PROGRAM
    // ========================================================

    let programId: mongoose.Types.ObjectId;

    if (mongoose.Types.ObjectId.isValid(data.program)) {
      programId = new mongoose.Types.ObjectId(data.program);
    } else {
      const programDoc = await Program.findOne({
        slug: data.program,
      });

      if (!programDoc) {
        return NextResponse.json(
          { error: "Program not found" },
          { status: 404 }
        );
      }

      programId = programDoc._id;
    }


    // ========================================================
    // GET PROGRAM
    // ========================================================

    const programDoc = await Program.findById(programId);

    if (!programDoc) {
      return NextResponse.json(
        { error: "Program not found" },
        { status: 404 }
      );
    }


    // ========================================================
    // FIND SUBPROGRAM
    // ========================================================

    const subprogramDoc =
      programDoc.subprograms?.find(
        (s: any) =>
          s.slug === data.subprogram
      );

    if (!subprogramDoc) {
      return NextResponse.json(
        {
          error: "Invalid subprogram",
        },
        { status: 400 }
      );
    }


    // ========================================================
    // VALUES
    // ========================================================

    let typeValue = "";
    let shorttermValue = "";


    // ========================================================
    // TYPE COURSE
    // ========================================================

    if (hasType) {
      const typeDoc =
        subprogramDoc.types?.find(
          (t: any) =>
            t.urlslug === data.type ||
            t.slug === data.type
        );

      if (!typeDoc) {
        return NextResponse.json(
          {
            error:
              "Invalid type for this subprogram",
          },
          { status: 400 }
        );
      }

      typeValue = data.type;
    }


    // ========================================================
    // SHORT TERM COURSE
    // ========================================================

    if (hasShortterm) {
      const shorttermDoc =
        subprogramDoc.shorttermprograms?.find(
          (s: any) =>
            s.urlslug === data.shorttermprogram ||
            s.slug === data.shorttermprogram
        );

      if (!shorttermDoc) {
        return NextResponse.json(
          {
            error:
              "Invalid short term program for this subprogram",
          },
          { status: 400 }
        );
      }

      shorttermValue =
        data.shorttermprogram;
    }


    // ========================================================
    // DUPLICATE CHECK
    // ========================================================

    let exists = null;

    if (hasType) {
      exists = await Coursedetails.findOne({
        program: programId,
        subprograms: data.subprogram,
        type: typeValue,
      });
    }

    if (hasShortterm) {
      exists = await Coursedetails.findOne({
        program: programId,
        subprograms: data.subprogram,
        shorttermSlug: shorttermValue,
      });
    }

    if (exists) {
      return NextResponse.json(
        {
          error: hasType
            ? "CourseDetails already exists for this Program/Subprogram/Type"
            : "CourseDetails already exists for this Program/Subprogram/Short Term Program",
        },
        { status: 409 }
      );
    }


    // ========================================================
    // FINAL PAYLOAD
    // ========================================================

    const payload: any = {
      program: programId,

      subprograms:
        data.subprogram,

      type: typeValue,

      shorttermSlug:
        shorttermValue,

      imageBanner:
        data.imageBanner || "",

      courses:
        data.courses,
    };


    // ========================================================
    // TYPE ID
    // ========================================================

    if (
      data.typeId &&
      mongoose.Types.ObjectId.isValid(
        data.typeId
      )
    ) {
      payload.typeId =
        new mongoose.Types.ObjectId(
          data.typeId
        );
    }


    console.log(
      "========== FINAL COURSE PAYLOAD =========="
    );

    console.log(payload);


    // ========================================================
    // CREATE
    // ========================================================

    const courseDoc =
      await Coursedetails.create(
        payload
      );

    return NextResponse.json(
      courseDoc,
      {
        status: 201,
      }
    );

  } catch (err: any) {

    console.error(
      "========== COURSE ERROR =========="
    );

    console.error(err);

    console.error(
      "MESSAGE:",
      err.message
    );

    if (err.errors) {
      console.error(
        "VALIDATION ERRORS:",
        err.errors
      );
    }

    return NextResponse.json(
      {
        error: err.message,
      },
      {
        status: 500,
      }
    );
  }
}