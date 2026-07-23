"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { GlareCard } from "../ui/glare-card";
import Image from "next/image";



// const COURSE_TYPE_MAPPING: Record<string, string> = {
//   "data-science-course": "full-stack-data-science-with-ai-course",

//   "certification-in-data-science": "full-stack-data-science-with-ai-course",

//   "data-science-with-ai-and-ml-course":
//     "full-stack-data-science-with-ai-course",

//   "advanced-certification-in-ai-and-ml-with-mlops":
//     "full-stack-data-science-gen-ai-course",

//   "advanced-certification-gen-ai": "full-stack-gen-ai-course",

//   "advanced-certification": "advanced-full-stack-certification-course",
// };
interface CourseUIProps {
  slug: string;
  urlslug: string;

  programSlug?: string;
  subprogramsSlug?: string;
  typeSlug?: string;

  initialCourses?: CourseItem[];
}
type OverviewSection = { _id?: string; description: string };
type ProjectItem = {
  _id?: string;
  label: string;
  icon?: string;
  media?: string;
};

type CourseItem = {
  _id: string;
  title: string;
  mainHeading?: string;
  imageURL?: string;
  colorCode?: string;
  overview?: { title: string; sections: OverviewSection[] };
  projectsAndCases?: { title: string; items: ProjectItem[] };
};

// type CourseDoc = {
//   _id: string;
//   type: string;
//   courses: CourseItem[];
// };
type CourseDoc = {
  _id: string;
  type?: string;
  typeSlug?: string;
  subprogramSlug?: string;
  courses?: CourseItem[];
};
// interface CourseUIProps {
//   slug: string;
//   urlslug: string;
// }
// interface CourseUIProps {
//   slug: string;
//   urlslug: string;

//   programSlug?: string;
//   subprogramsSlug?: string;
//   typeSlug?: string;
// }

// export default function CourseUI({ slug, urlslug }: CourseUIProps) {
export default function CourseUI({
  slug,
  urlslug,
  programSlug,
  subprogramsSlug,
  typeSlug,
  initialCourses=[]
}: CourseUIProps) {
  console.log("PROGRAM", programSlug);
  console.log("SUBPROGRAM", subprogramsSlug);
  console.log("TYPE", typeSlug);
  if (slug.toLowerCase() === "bca") {
    return null;
  }
  console.log("SLUG RECEIVED:", slug);
  console.log("UrlSLUG RECEIVED:", urlslug);
  const [loading, setLoading] = useState(false);
  // const [allCourses, setAllCourses] = useState<CourseItem[]>([]);
  const [allCourses, setAllCourses] = useState<CourseItem[]>(
    initialCourses || [],
  );
  // const [activeTab, setActiveTab] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string | null>(
    initialCourses?.[0]?._id || null,
  );
  // console.log("API DATA:", data);
  // useEffect(() => {
  //   const fetchCourses = async () => {
  //     setLoading(true);
  //     try {
  //       const res = await fetch(
  //         `/api/coursedetails/resolve?program=${programSlug}&subprogram=${subprogramsSlug}&type=${typeSlug}`,
  //       );
  // fetch("/api/coursedetails");
  // const data: CourseDoc[] = await res.json();
  // const data: CourseDoc = await res.json();
  // if (!res.ok) {
  //   console.error("Course resolve failed", data);
  //   setAllCourses([]);
  //   return;
  // }
  // console.log("COURSE DOC", data);

  // const coursesFlattened = data?.courses || [];

  // setAllCourses(coursesFlattened);

  // if (coursesFlattened.length > 0) {
  //   setActiveTab(coursesFlattened[0]._id);
  // }
  // console.log("API DATA:", data);
  // Filter documents by type
  // console.log(
  //   "ALL TYPES",
  //   data.map((d) => ({
  //     type: d.type,
  //     courses: d.courses?.length,
  //   })),
  // );
  //  const matchedDocs = data.filter((doc) => {
  //    const matched =
  //      doc.type?.toLowerCase() === slug.toLowerCase() ||
  //      doc.type?.toLowerCase() === urlslug.toLowerCase();

  //    if (matched) {
  //      console.log("MATCHED DOC", {
  //        docType: doc.type,
  //        slug,
  //        urlslug,
  //      });
  //    }

  //    return matched;
  //  });
  // const mappedSlug =
  //   COURSE_TYPE_MAPPING[slug.toLowerCase()] || slug.toLowerCase();

  // const mappedUrlSlug =
  //   COURSE_TYPE_MAPPING[urlslug.toLowerCase()] || urlslug.toLowerCase();

  // console.log("Mapped Slug:", mappedSlug);
  // console.log("Mapped UrlSlug:", mappedUrlSlug);

  // const matchedDocs = data.filter((doc) => {
  //   return (
  //     doc.type?.toLowerCase() === mappedSlug ||
  //     doc.type?.toLowerCase() === mappedUrlSlug
  //   );
  // });

  // console.log("MATCHED DOCS", matchedDocs);

  // // Flatten all courses inside matched documents
  // const coursesFlattened: CourseItem[] = matchedDocs.flatMap(
  //   (doc) => doc.courses,
  // );

  // setAllCourses(coursesFlattened);

  // if (coursesFlattened.length > 0) {
  //   setActiveTab(coursesFlattened[0]._id);
  // }
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  //   if (slug) fetchCourses();
  // }, [slug]);

  const selectedCourse = useMemo(
    () => allCourses.find((c) => c._id === activeTab) || null,
    [activeTab, allCourses],
  );

  const activeColor = selectedCourse?.colorCode || "#f9a620";

  return (
    <div className="bg-gradient-to-b from-[#101018] to-[#0D0BAA] py-16">
      {/* Page Title */}
      <h1 className="text-center text-white text-3xl md:text-4xl lg:text-5xl font-bold mb-16">
        {slug.replace(/-/g, " ").toUpperCase()}
      </h1>

      <div className="w-full flex justify-center">
        <div className="flex flex-col lg:flex-row gap-8 w-full max-w-[1400px] px-4">
          {/* LEFT TABS */}
          <div className="w-full lg:w-1/4 flex flex-col gap-4">
            {loading
              ? Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <Skeleton
                      key={i}
                      className="h-12 w-full rounded-xl bg-gray-300"
                    />
                  ))
              : allCourses.map((course) => {
                  const active = course._id === activeTab;
                  const color = course.colorCode || "#f9a620";
                  return (
                    <button
                      key={course._id}
                      onClick={() => setActiveTab(course._id)}
                      className={`w-full h-20 rounded-xl px-4 py-3 text-lg font-semibold border transition-all
                        ${
                          active
                            ? `bg-[${color}] text-white shadow-lg border-[${color}]`
                            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                        }
                      `}
                      style={{
                        backgroundColor: active ? color : undefined,
                        borderColor: active ? color : undefined,
                      }}
                    >
                      {course.title}
                    </button>
                  );
                })}
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex-1 flex flex-col gap-8 p-6 rounded-2xl bg-amber-50">
            {/* MAIN HEADING */}
            <div
              className="rounded-2xl p-6 shadow-lg"
              style={{ backgroundColor: activeColor }}
            >
              <h2 className="text-3xl font-bold text-white">
                {selectedCourse?.mainHeading || "Main Heading"}
              </h2>
              <div
                className="w-24 border-b-4 mt-2"
                style={{ borderColor: "#ffffff" }}
              ></div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
              {/* OVERVIEW */}
              <Card className="flex-1 bg-[#edf3f8] text-black shadow-xl border rounded-2xl">
                <CardHeader className="flex justify-center">
                  <CardTitle className="text-xl font-semibold border-b">
                    Course Content
                  </CardTitle>
                </CardHeader>

                <CardContent className="max-h-80 overflow-y-auto pr-2">
                  <ul className="list-disc list-inside space-y-2 text-lg">
                    {selectedCourse?.overview?.sections?.map((sec, idx) => (
                      <li key={idx}>{sec.description}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* IMAGE CARD */}
              <div className="w-full lg:w-1/3 flex justify-center">
                <GlareCard className="w-full h-full p-4 flex items-center justify-center rounded-2xl shadow-xl">
                  <Image
                    src={selectedCourse?.imageURL || "/placeholder-image.png"}
                    alt="Course"
                    width={200}
                    height={200}
                    className="object-contain rounded-xl"
                  />
                </GlareCard>
              </div>
            </div>

            {/* PROJECTS & CASES */}
            <Card className="bg-[#edf3f8] text-black rounded-2xl shadow-xl border">
              <CardHeader>
                <CardTitle className="text-2xl font-semibold border-b pb-2">
                  {selectedCourse?.projectsAndCases?.title ||
                    "Projects & Case Studies"}
                </CardTitle>
              </CardHeader>

              <CardContent className="flex gap-4 overflow-x-auto py-3">
                {selectedCourse?.projectsAndCases?.items?.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white shadow border min-w-fit"
                  >
                    {item.icon || item.media ? (
                      <img
                        src={item.icon || item.media}
                        alt={item.label}
                        className="w-14 h-14 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-14 h-14 bg-gray-300 rounded-full flex items-center justify-center text-lg font-bold">
                        {item.label?.charAt(0)}
                      </div>
                    )}
                    <span className="text-lg font-medium">{item.label}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
