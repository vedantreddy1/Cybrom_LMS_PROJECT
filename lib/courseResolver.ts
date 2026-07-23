// import { NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Coursedetails from "@/models/Coursedetails";
import Program from "@/models/Program";
import { IProgram } from "@/models/Program";
import "@/models/CoursedetailsSchemas/Technology";
import "@/models/CoursedetailsSchemas/Tools";
import "@/models/CoursedetailsSchemas/Skill";
import "@/models/CoursedetailsSchemas/Career";
import "@/models/CoursedetailsSchemas/Highlights";
import "@/models/CoursedetailsSchemas/Projects";
import "@/models/MasterModels/Topic";
import "@/models/MasterModels/MediaAsset";
export async function resolveCourseDetails(
  programSlug: string,
  subprogramSlug: string,
  typeSlug: string,
 
) {
  await ensureDb();

  //   const program:any = await Program.findOne({
  //     slug: programSlug,
  //   }).lean();
  const program = await Program.findOne({
    slug: programSlug,
  }).lean<IProgram>();

  if (!program) {
    throw new Error("Program not found");
  }

  let courseDetails = await Coursedetails.findOne({
    program: program._id,
    subprograms: subprogramSlug,
    typeSlug,
 
  })
    .populate({
      path: "courses.technologies",
      populate: {
        path: "mediaAssetId",
      },
    })
    .populate({
      path: "courses.topics",
      populate: {
        path: "mediaAssetId",
      },
    })
    .populate({
      path: "courses.tools",
      populate: {
        path: "mediaAssetId",
      },
    })
    .populate({
      path: "courses.skills",
      populate: {
        path: "mediaAssetId",
      },
    })
    .populate("courses.careerOutcomes")
    .populate({
      path: "courses.highlights",
      populate: {
        path: "mediaAssetId",
      },
    })
    .populate({
      path: "courses.projects",
      populate: {
        path: "mediaAssetId",
      },
    });
    // .populate("courses.technologies")
    // .populate("courses.topics")
    // .populate("courses.tools")
    // .populate("courses.skills")
    // .populate("courses.careerOutcomes")
    // .populate("courses.highlights")
    // .populate("courses.projects")
    // .lean({
    //   getters: true,
    //   virtuals: true,
    // });;

  if (courseDetails) {
    return JSON.parse(JSON.stringify(courseDetails));
  }

  // ==========================
  // LEGACY DATA LOOKUP
  // ==========================

  const subprogram = program.subprograms?.find(
    (s: any) => s.slug === subprogramSlug,
  );

  //   if (!subprogram) {
  //     return NextResponse.json(
  //       { error: "Subprogram not found" },
  //       { status: 404 },
  //     );
  //   }
  if (!subprogram) {
    throw new Error("Subprogram not found");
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
  //   if (!type) {
  //     return NextResponse.json({ error: "Type not found" }, { status: 404 });
  //   }
  if (!type) {
    throw new Error("Type not found");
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
  })
    .populate({
      path: "courses.technologies",
      populate: {
        path: "mediaAssetId",
      },
    })
    .populate({
      path: "courses.topics",
      populate: {
        path: "mediaAssetId",
      },
    })
    .populate({
      path: "courses.tools",
      populate: {
        path: "mediaAssetId",
      },
    })
    .populate({
      path: "courses.skills",
      populate: {
        path: "mediaAssetId",
      },
    })
    .populate("courses.careerOutcomes")
    .populate({
      path: "courses.highlights",
      populate: {
        path: "mediaAssetId",
      },
    })
    .populate({
      path: "courses.projects",
      populate: {
        path: "mediaAssetId",
      },
    });
    // .populate("courses.technologies")
    // .populate("courses.tools")
    // .populate("courses.skills")
    // .populate("courses.careerOutcomes")
    // .populate("courses.highlights")
    // .populate("courses.projects")
    // .lean({
    //   getters: true,
    //   virtuals: true,
    // });;

  //   return NextResponse.json(courseDetails || {});
 return JSON.parse(JSON.stringify(courseDetails));
}
//   return CourseDetails;
