// // // import CourseUI from "./CourseUI";

// // // async function getCourseData(
// // //   programSlug?: string,
// // //   subprogramSlug?: string,
// // //   typeSlug?: string,
// // // ) {
// // //   const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// // //   const res = await fetch(
// // //     `${baseUrl}/api/coursedetails/resolve?program=${programSlug}&subprogram=${subprogramSlug}&type=${typeSlug}`,
// // //     {
// // //       cache: "no-store",
// // //     },
// // //   );

// // //   if (!res.ok) {
// // //     return { courses: [] };
// // //   }

// // //   return res.json();
// // // }

// // // export default async function CourseUIServer(props: {
// // //   slug: string;
// // //   urlslug: string;
// // //   programSlug?: string;
// // //   subprogramsSlug?: string;
// // //   typeSlug?: string;
// // // }) {
// // //   const courseDoc = await getCourseData(
// // //     props.programSlug,
// // //     props.subprogramsSlug,
// // //     props.typeSlug,
// // //   );

// // //   return <CourseUI {...props} initialCourses={courseDoc?.courses || []} />;
// // // }
// // // import CourseUI from "./CourseUI";
// // import { resolveCourseDetails } from "@/lib/courseResolver";
// // import CourseUIV2 from "./CourseUIV2";

// // export default async function CourseUIServer(props: {
// //   slug: string;
// //   urlslug: string;
// //   programSlug?: string;
// //   subprogramsSlug?: string;

// //   typeSlug?: string;
// // }) {
// //   let courseDoc: any = null;

// //   if (props.programSlug && props.subprogramsSlug && props.typeSlug) {
// //     courseDoc = await resolveCourseDetails(
// //       props.programSlug,
// //       props.subprogramsSlug,
// //       props.typeSlug,
// //     );
// //   }
// //   console.log("COURSE DOC", JSON.stringify(courseDoc, null, 2));
// //   return (
// //     <CourseUIV2
// //       {...props}
// //       imageBanner={courseDoc?.imageBanner}
// //       initialCourses={courseDoc?.courses || []}
// //     />
// //   );
// // }

// import { resolveCourseDetails } from "@/lib/courseResolver";
// import CourseUIV2 from "./CourseUIV2";

// // export default async function CourseUIServer(props: {
// //   slug: string;
// //   urlslug: string;

// //   programSlug?: string;
// //   subprogramsSlug?: string;

// //   // For Type pages
// //   typeSlug?: string;

// //   // For Short-Term Program pages
// //   shorttermSlug?: string;
// // }) {
// //   let courseDoc: any = null;

// //   // ============================================
// //   // TYPE / SHORT-TERM COURSE RESOLUTION
// //   // ============================================

// //   if (props.programSlug && props.subprogramsSlug && props.typeSlug) {
// //     // Existing Type page
// //     courseDoc = await resolveCourseDetails(
// //       props.programSlug,
// //       props.subprogramsSlug,
// //       props.typeSlug,
// //     );
// //   } else if (
// //     props.programSlug &&
// //     props.subprogramsSlug &&
// //     props.shorttermSlug
// //   ) {
// //     // Short-Term Program page
// //     courseDoc = await resolveCourseDetails(
// //       props.programSlug,
// //       props.subprogramsSlug,
// //       props.shorttermSlug,
// //     );
// //   }

// //   console.log("COURSE DOC", JSON.stringify(courseDoc, null, 2));

// //   return (
// //     <CourseUIV2
// //       {...props}
// //       imageBanner={courseDoc?.imageBanner}
// //       initialCourses={courseDoc?.courses || []}
// //     />
// //   );
// // }

// export default async function CourseUIServer(props: {
//   slug: string;
//   urlslug: string;
//   programSlug?: string;
//   subprogramsSlug?: string;
//   typeSlug?: string;
//   shorttermSlug?: string;
// }) {
//   let courseDoc: any = null;

//   if (props.programSlug && props.subprogramsSlug && props.typeSlug) {
//     courseDoc = await resolveCourseDetails(
//       props.programSlug,
//       props.subprogramsSlug,
//       props.typeSlug,
//     );
//   }

//   if (props.programSlug && props.subprogramsSlug && props.shorttermSlug) {
//     courseDoc = await resolveCourseDetails(
//       props.programSlug,
//       props.subprogramsSlug,
//       undefined,
//       props.shorttermSlug,
//     );
//   }

//   console.log("COURSE DOC", JSON.stringify(courseDoc, null, 2));

//   return (
//     <CourseUIV2
//       {...props}
//       imageBanner={courseDoc?.imageBanner}
//       initialCourses={courseDoc?.courses || []}
//     />
//   );
// }

import { resolveCourseDetails } from "@/lib/courseResolver";
import CourseUIV2 from "./CourseUIV2";

interface CourseUIServerProps {
  slug: string;
  urlslug: string;

  programSlug?: string;
  subprogramsSlug?: string;

  // Normal Type page
  typeSlug?: string;

  // Short-Term Program page
  shorttermSlug?: string;
}

export default async function CourseUIServer(props: CourseUIServerProps) {
  let courseDoc: any = null;

  // =====================================================
  // TYPE PAGE
  // =====================================================

  if (props.programSlug && props.subprogramsSlug && props.typeSlug) {
    console.log("COURSE SERVER → TYPE");

    courseDoc = await resolveCourseDetails(
      props.programSlug,
      props.subprogramsSlug,
      props.typeSlug,
    );
  }

  // =====================================================
  // SHORT-TERM PAGE
  // =====================================================
  else if (props.programSlug && props.subprogramsSlug && props.shorttermSlug) {
    console.log("COURSE SERVER → SHORT-TERM");

    courseDoc = await resolveCourseDetails(
      props.programSlug,
      props.subprogramsSlug,
      undefined,
      props.shorttermSlug,
    );
  }

  console.log("COURSE DOC", JSON.stringify(courseDoc, null, 2));

  return (
    <CourseUIV2
      {...props}
      imageBanner={courseDoc?.imageBanner}
      initialCourses={courseDoc?.courses || []}
    />
  );
}