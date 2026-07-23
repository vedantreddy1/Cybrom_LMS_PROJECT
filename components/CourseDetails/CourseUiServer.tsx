// import CourseUI from "./CourseUI";

// async function getCourseData(
//   programSlug?: string,
//   subprogramSlug?: string,
//   typeSlug?: string,
// ) {
//   const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

//   const res = await fetch(
//     `${baseUrl}/api/coursedetails/resolve?program=${programSlug}&subprogram=${subprogramSlug}&type=${typeSlug}`,
//     {
//       cache: "no-store",
//     },
//   );

//   if (!res.ok) {
//     return { courses: [] };
//   }

//   return res.json();
// }

// export default async function CourseUIServer(props: {
//   slug: string;
//   urlslug: string;
//   programSlug?: string;
//   subprogramsSlug?: string;
//   typeSlug?: string;
// }) {
//   const courseDoc = await getCourseData(
//     props.programSlug,
//     props.subprogramsSlug,
//     props.typeSlug,
//   );

//   return <CourseUI {...props} initialCourses={courseDoc?.courses || []} />;
// }
// import CourseUI from "./CourseUI";
import { resolveCourseDetails } from "@/lib/courseResolver";
import CourseUIV2 from "./CourseUIV2";

export default async function CourseUIServer(props: {
  slug: string;
  urlslug: string;
  programSlug?: string;
  subprogramsSlug?: string;

  typeSlug?: string;
}) {
  let courseDoc: any = null;

  if (props.programSlug && props.subprogramsSlug && props.typeSlug) {
    courseDoc = await resolveCourseDetails(
      props.programSlug,
      props.subprogramsSlug,
      props.typeSlug,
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
