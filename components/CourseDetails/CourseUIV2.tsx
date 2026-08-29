// // // // // "use client";
// // // // // import { useMemo, useState } from "react";
// // // // // import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// // // // // import TechnologyGrid from "../CourseDetailsV2/TechnologyGrid";
// // // // // import MasterGrid from "../CourseDetailsV2/MasterGrid";
// // // // // import CareerOutcomes from "../CourseDetailsV2/CareerOutcomes";
// // // // // import SkillsSection from "../CourseDetailsV2/SkillsSection";
// // // // // import HighlightsSection from "../CourseDetailsV2/HighlightsSection";
// // // // // import ProjectsSection from "../CourseDetailsV2/ProjectSection";
// // // // // import { CourseHeroV2 } from "../CourseDetailsV2/CourseHeroV2";
// // // // // import ModuleSlider from "../CourseDetailsV2/ModuleSlider";
// // // // // import CourseSnapshot from "../CourseDetailsV2/CourseSnapshot";
// // // // // import CourseRoadmap from "../CourseDetailsV2/CourseRoadmap";
// // // // // import TopicSection from "../CourseDetailsV2/TopicsSection";
// // // // // import SelectedModuleDetails from "../CourseDetailsV2/SelectedModuleDetails";

// // // // // type OverviewSection = { _id?: string; heading: string; description: string };
// // // // // type ProjectItem = {
// // // // //   _id?: string;
// // // // //   label: string;
// // // // //   icon?: string;
// // // // //   media?: string;
// // // // // };

// // // // // type CourseItem = {
// // // // //   _id: string;
// // // // //   title: string;
// // // // //   mainHeading?: string;
// // // // //   imageURL?: string;

// // // // //   shortDescription?: string;
// // // // //   colorCode?: string;
// // // // //   overview?: { title: string; sections: OverviewSection[] };
// // // // //   projectsAndCases?: { title: string; items: ProjectItem[] };
// // // // //   duration?: any;
// // // // //   topics?: any[];
// // // // //   technologies?: any[];
// // // // //   tools?: any[];
// // // // //   skills?: any[];
// // // // //   careerOutcomes?: any[];
// // // // //   highlights?: any[];
// // // // //   projects?: any[];
// // // // // };
// // // // // interface CourseUIProps {
// // // // //   slug: string;
// // // // //   urlslug: string;

// // // // //   programSlug?: string;
// // // // //   subprogramsSlug?: string;
// // // // //   typeSlug?: string;

// // // // //   imageBanner?: string;

// // // // //   initialCourses?: CourseItem[];
// // // // // }
// // // // // export default function CourseUIV2({
// // // // //   slug,
// // // // //   urlslug,
// // // // //   programSlug,
// // // // //   subprogramsSlug,
// // // // //   typeSlug,
// // // // //   imageBanner,
// // // // //   initialCourses = [],
// // // // // }: CourseUIProps) {
// // // // //   if (slug.toLowerCase() === "bca") {
// // // // //     return null;
// // // // //   }

// // // // //   const allCourses = initialCourses;
// // // // //   const [activeModule, setActiveModule] = useState(0);

// // // // //   if (!allCourses.length) {
// // // // //     return <div>No course modules found</div>;
// // // // //   }

// // // // //   const currentModule = allCourses[activeModule];
// // // // //   const totalProjects = allCourses.reduce(
// // // // //     (acc, course) => acc + (course.projects?.length || 0),
// // // // //     0,
// // // // //   );
// // // // //   return (
// // // // //     // <div className="w-full flex justify-center">
// // // // //     //   <div
// // // // //     //     className="
// // // // //     //   min-h-screen
// // // // //     //   w-full
// // // // //     //   bg-gradient-to-b
// // // // //     //   from-[#08142F]
// // // // //     //   via-[#0D1B45]
// // // // //     //   to-[#11235A]
// // // // //     //   flex
// // // // //     //   justify-center
// // // // //     // "
// // // // //     //   >
// // // // //     <div className="relative min-h-screen w-full overflow-hidden bg-[#05082B]">
// // // // //       {/* Decorative Hero Artwork */}
// // // // //       <img
// // // // //         src="/images/course-hero-bg.png"
// // // // //         alt=""
// // // // //         aria-hidden="true"
// // // // //         className="
// // // // //       pointer-events-none
// // // // //       absolute
// // // // //       right-[-80px]
// // // // //       top-[80px]
// // // // //       z-0
// // // // //       w-[700px]
// // // // //       max-w-none
// // // // //       object-contain
// // // // //       opacity-100
// // // // //     "
// // // // //       />

// // // // //       {/* Main Content */}
// // // // //       <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 py-10 pb-24">
// // // // //         <CourseHeroV2
// // // // //           title={slug.replace(/-/g, " ").toUpperCase()}
// // // // //           description={
// // // // //             currentModule?.shortDescription || "Become a Job Ready Developer"
// // // // //           }
// // // // //           imageURL={currentModule?.imageURL}
// // // // //           imageBanner={imageBanner}
// // // // //           duration={`${currentModule?.duration?.value || 0} ${
// // // // //             currentModule?.duration?.unit || ""
// // // // //           }`}
// // // // //           projectsCount={totalProjects}
// // // // //         />

// // // // //         <div className="mt-2">
// // // // //           <ModuleSlider
// // // // //             modules={allCourses}
// // // // //             activeIndex={activeModule}
// // // // //             onChange={setActiveModule}
// // // // //           />
// // // // //         </div>
// // // // //         {/* <CourseSnapshot
// // // // //     shadow-2xl      modulesCount={allCourses.length}
// // // // //           projectsCount={currentModule.projects?.length || 0}
// // // // //           duration={`${currentModule.duration?.value || 0} ${currentModule.duration?.unit || ""}`}
// // // // //         /> */}
// // // // //         {/* <div
// // // // //           className="
// // // // //       bg-gray-300
// // // // //     rounded-[32px]
// // // // //     p-4
// // // // //     mt-2

// // // // //   "
// // // // //         > */}
// // // // //         {/* <div
// // // // //           className="
// // // // // bg-gradient-to-br
// // // // // from-[#EAF0FF]
// // // // // to-[#F8FAFF]
// // // // // rounded-[32px]
// // // // // p-4
// // // // // mt-4
// // // // // shadow-2xl
// // // // // "
// // // // //         > */}
// // // // //         <div
// // // // //           className="
// // // // // bg-gradient-to-br
// // // // // from-[#EAF0FF]
// // // // // to-[#F8FAFF]
// // // // // rounded-[20px]
// // // // // lg:rounded-[32px]
// // // // // p-4
// // // // // lg:p-6
// // // // // mt-4
// // // // // shadow-2xl
// // // // // gap-4
// // // // // "
// // // // //         >
// // // // //           {/* <div className="mt-6 grid lg:grid-cols-[300px_1fr] gap-6"> */}
// // // // //           {/* <div className="mt-2 grid lg:grid-cols-[280px_1fr_350px] gap-6"> */}
// // // // //           <div
// // // // //             className="
// // // // //     mt-2
// // // // //     grid
// // // // //     gap-4
// // // // //     lg:gap-6
// // // // //     lg:grid-cols-[280px_1fr_350px]
// // // // //   "
// // // // //           >
// // // // //             {/* LEFT SIDEBAR */}
// // // // //             <div className="hidden lg:block space-y-6">
// // // // //               {/* <CourseSnapshot
// // // // //                 modulesCount={allCourses.length}
// // // // //                 projectsCount={currentModule.projects?.length || 0}
// // // // //                 duration={`${currentModule.duration?.value || 0} ${currentModule.duration?.unit || ""}`}
// // // // //               /> */}
// // // // //               <CourseSnapshot
// // // // //                 modulesCount={allCourses.length}
// // // // //                 projectsCount={currentModule.projects?.length || 0}
// // // // //                 duration={`${currentModule.duration?.value || 0} ${currentModule.duration?.unit || ""}`}
// // // // //                 highlights={currentModule?.highlights || []}
// // // // //               />

// // // // //               {/* <SkillsSection technologies={currentModule?.technologies || []} /> */}
// // // // //             </div>

// // // // //             {/* CENTER CONTENT */}
// // // // //             <div>
// // // // //               <SelectedModuleDetails
// // // // //                 module={currentModule}
// // // // //                 moduleIndex={activeModule}
// // // // //               />
// // // // //             </div>

// // // // //             {/* RIGHT SIDEBAR */}
// // // // //             <div className=" lg:block space-y-6">
// // // // //               {/* <CareerOutcomes
// // // // //       careers={currentModule?.careerOutcomes || []}
// // // // //     /> */}
// // // // //               <ProjectsSection projects={currentModule?.projects || []} />
// // // // //               {/* <HighlightsSection highlights={currentModule?.highlights || []} /> */}
// // // // //               <CareerOutcomes careers={currentModule?.careerOutcomes || []} />
// // // // //               {/* <MasterGrid
// // // // //       title="Tools You'll Use"
// // // // //       items={currentModule?.tools || []}
// // // // //     /> */}
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>

// // // // //         {/* <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-3 bg-white border-t"> */}
// // // // //         <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-3 bg-white border-t shadow-lg">
// // // // //           <button
// // // // //             className="
// // // // //           w-full
// // // // //           rounded-xl
// // // // //           bg-orange-500
// // // // //           py-3
// // // // //           font-semibold
// // // // //           text-white
// // // // //         "
// // // // //           >
// // // // //             Download Full Syllabus
// // // // //           </button>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // "use client";

// // // // import { useState } from "react";
// // // // import { CourseHeroV2 } from "../CourseDetailsV2/CourseHeroV2";
// // // // import ModuleSlider from "../CourseDetailsV2/ModuleSlider";
// // // // import CourseSnapshot from "../CourseDetailsV2/CourseSnapshot";
// // // // import ProjectsSection from "../CourseDetailsV2/ProjectSection";
// // // // import CareerOutcomes from "../CourseDetailsV2/CareerOutcomes";
// // // // import SelectedModuleDetails from "../CourseDetailsV2/SelectedModuleDetails";

// // // // type OverviewSection = {
// // // //   _id?: string;
// // // //   heading: string;
// // // //   description: string;
// // // // };

// // // // type ProjectItem = {
// // // //   _id?: string;
// // // //   label: string;
// // // //   icon?: string;
// // // //   media?: string;
// // // // };

// // // // type CourseItem = {
// // // //   _id: string;
// // // //   title: string;
// // // //   mainHeading?: string;
// // // //   imageURL?: string;
// // // //   shortDescription?: string;
// // // //   colorCode?: string;

// // // //   overview?: {
// // // //     title: string;
// // // //     sections: OverviewSection[];
// // // //   };

// // // //   projectsAndCases?: {
// // // //     title: string;
// // // //     items: ProjectItem[];
// // // //   };

// // // //   duration?: {
// // // //     value?: number | string;
// // // //     unit?: string;
// // // //   };

// // // //   topics?: any[];
// // // //   technologies?: any[];
// // // //   tools?: any[];
// // // //   skills?: any[];
// // // //   careerOutcomes?: any[];
// // // //   highlights?: any[];
// // // //   projects?: any[];
// // // // };

// // // // interface CourseUIProps {
// // // //   slug: string;
// // // //   urlslug: string;

// // // //   programSlug?: string;
// // // //   subprogramsSlug?: string;
// // // //   typeSlug?: string;

// // // //   /**
// // // //    * Course-level banner/artwork.
// // // //    * This is now rendered by CourseUIV2 behind the hero,
// // // //    * instead of being handled by CourseHeroV2.
// // // //    */
// // // //   imageBanner?: string;

// // // //   initialCourses?: CourseItem[];
// // // // }

// // // // export default function CourseUIV2({
// // // //   slug,
// // // //   urlslug,
// // // //   programSlug,
// // // //   subprogramsSlug,
// // // //   typeSlug,
// // // //   imageBanner,
// // // //   initialCourses = [],
// // // // }: CourseUIProps) {
// // // //   const [activeModule, setActiveModule] = useState(0);

// // // //   // Keep the BCA behavior without violating the Rules of Hooks.
// // // //   if (slug.toLowerCase() === "bca") {
// // // //     return null;
// // // //   }

// // // //   const allCourses = initialCourses;

// // // //   if (!allCourses.length) {
// // // //     return (
// // // //       <div className="min-h-screen w-full bg-[#05082B] flex items-center justify-center">
// // // //         <p className="text-white/80">No course modules found</p>
// // // //       </div>
// // // //     );
// // // //   }

// // // //   // Prevent an invalid active index after modules/data change.
// // // //   const safeActiveModule = Math.min(
// // // //     activeModule,
// // // //     Math.max(allCourses.length - 1, 0),
// // // //   );

// // // //   const currentModule = allCourses[safeActiveModule];

// // // //   const totalProjects = allCourses.reduce(
// // // //     (acc, course) => acc + (course.projects?.length || 0),
// // // //     0,
// // // //   );

// // // //   const durationValue = currentModule?.duration?.value ?? 0;
// // // //   const durationUnit = currentModule?.duration?.unit ?? "";

// // // //   return (
// // // //     <div className="relative min-h-screen w-full overflow-hidden bg-[#05082B]">
// // // //       {/* =========================================================
// // // //           PAGE BACKGROUND GLOW
// // // //           ========================================================= */}
// // // //       <div
// // // //         aria-hidden="true"
// // // //         className="
// // // //           pointer-events-none
// // // //           absolute
// // // //           left-1/2
// // // //           top-0
// // // //           z-0
// // // //           h-[700px]
// // // //           w-[1000px]
// // // //           -translate-x-1/2
// // // //           rounded-full
// // // //           bg-[#111A55]/40
// // // //           blur-[120px]
// // // //         "
// // // //       />

// // // //       {/* =========================================================
// // // //           MAIN CONTENT
// // // //           ========================================================= */}
// // // //       <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 py-8 pb-24 sm:px-5 lg:px-6 lg:py-10">
// // // //         {/* =======================================================
// // // //             HERO + MODULES VISUAL AREA

// // // //             imageBanner is intentionally owned by CourseUIV2.
// // // //             CourseHeroV2 only handles the hero content.
// // // //             ======================================================= */}
// // // //         <section className="relative overflow-hidden rounded-[24px] lg:rounded-[32px]">
// // // //           {/* COURSE BANNER / LAPTOP ARTWORK */}
// // // //           {imageBanner && (
// // // //             <img
// // // //               src={imageBanner}
// // // //               alt=""
// // // //               aria-hidden="true"
// // // //               className="
// // // //                 pointer-events-none
// // // //                 absolute
// // // //                 right-[-180px]
// // // //                 top-[-80px]
// // // //                 z-0
// // // //                 w-[650px]
// // // //                 max-w-none
// // // //                 select-none
// // // //                 object-contain

// // // //                 sm:right-[-150px]
// // // //                 sm:top-[-70px]
// // // //                 sm:w-[700px]

// // // //                 lg:right-[-110px]
// // // //                 lg:top-[-70px]
// // // //                 lg:w-[780px]

// // // //                 xl:right-[-70px]
// // // //                 xl:top-[-60px]
// // // //                 xl:w-[840px]
// // // //               "
// // // //             />
// // // //           )}

// // // //           {/* DARK BACKGROUND */}
// // // //           <div
// // // //             aria-hidden="true"
// // // //             className="
// // // //               pointer-events-none
// // // //               absolute
// // // //               inset-0
// // // //               z-0
// // // //               bg-[#05082B]
// // // //             "
// // // //           />

// // // //           {/* LEFT-TO-RIGHT READABILITY OVERLAY */}
// // // //           <div
// // // //             aria-hidden="true"
// // // //             className="
// // // //               pointer-events-none
// // // //               absolute
// // // //               inset-0
// // // //               z-[1]
// // // //               bg-gradient-to-r
// // // //               from-[#05082B]
// // // //               via-[#05082B]/90
// // // //               via-55%
// // // //               to-[#05082B]/20
// // // //             "
// // // //           />

// // // //           {/* BOTTOM BLEND INTO MODULE SLIDER */}
// // // //           <div
// // // //             aria-hidden="true"
// // // //             className="
// // // //               pointer-events-none
// // // //               absolute
// // // //               inset-x-0
// // // //               bottom-0
// // // //               z-[1]
// // // //               h-40
// // // //               bg-gradient-to-t
// // // //               from-[#05082B]
// // // //               to-transparent
// // // //             "
// // // //           />

// // // //           {/* HERO + MODULE CONTENT */}
// // // //           <div className="relative z-10">
// // // //             <CourseHeroV2
// // // //               title={slug.replace(/-/g, " ").toUpperCase()}
// // // //               description={
// // // //                 currentModule?.shortDescription ||
// // // //                 "Become a Job Ready Developer"
// // // //               }
// // // //               imageURL={currentModule?.imageURL}
// // // //               duration={`${durationValue} ${durationUnit}`.trim()}
// // // //               projectsCount={totalProjects}
// // // //             />

// // // //             {/* MODULE SLIDER */}
// // // //             <div className="mt-2 px-0 pb-3">
// // // //               <ModuleSlider
// // // //                 modules={allCourses}
// // // //                 activeIndex={safeActiveModule}
// // // //                 onChange={setActiveModule}
// // // //               />
// // // //             </div>
// // // //           </div>
// // // //         </section>

// // // //         {/* =======================================================
// // // //             COURSE DETAILS
// // // //             ======================================================= */}
// // // //         <section
// // // //           className="
// // // //             mt-4
// // // //             rounded-[20px]
// // // //             bg-gradient-to-br
// // // //             from-[#EAF0FF]
// // // //             to-[#F8FAFF]
// // // //             p-4
// // // //             shadow-2xl
// // // //             lg:rounded-[32px]
// // // //             lg:p-6
// // // //           "
// // // //         >
// // // //           <div
// // // //             className="
// // // //               mt-2
// // // //               grid
// // // //               gap-4
// // // //               lg:grid-cols-[280px_1fr_350px]
// // // //               lg:gap-6
// // // //             "
// // // //           >
// // // //             {/* LEFT SIDEBAR */}
// // // //             <aside className="hidden space-y-6 lg:block">
// // // //               <CourseSnapshot
// // // //                 modulesCount={allCourses.length}
// // // //                 projectsCount={currentModule?.projects?.length || 0}
// // // //                 duration={`${durationValue} ${durationUnit}`.trim()}
// // // //                 highlights={currentModule?.highlights || []}
// // // //               />
// // // //             </aside>

// // // //             {/* CENTER CONTENT */}
// // // //             <main className="min-w-0">
// // // //               <SelectedModuleDetails
// // // //                 module={currentModule}
// // // //                 moduleIndex={safeActiveModule}
// // // //               />
// // // //             </main>

// // // //             {/* RIGHT SIDEBAR */}
// // // //             <aside className="min-w-0 space-y-6">
// // // //               <ProjectsSection projects={currentModule?.projects || []} />

// // // //               <CareerOutcomes careers={currentModule?.careerOutcomes || []} />
// // // //             </aside>
// // // //           </div>
// // // //         </section>

// // // //         {/* =======================================================
// // // //             MOBILE DOWNLOAD CTA
// // // //             ======================================================= */}
// // // //         <div
// // // //           className="
// // // //             fixed
// // // //             bottom-0
// // // //             left-0
// // // //             right-0
// // // //             z-50
// // // //             border-t
// // // //             bg-white
// // // //             p-3
// // // //             shadow-[0_-8px_30px_rgba(0,0,0,0.12)]
// // // //             lg:hidden
// // // //           "
// // // //         >
// // // //           <button
// // // //             type="button"
// // // //             className="
// // // //               w-full
// // // //               rounded-xl
// // // //               bg-orange-500
// // // //               py-3
// // // //               font-semibold
// // // //               text-white
// // // //               shadow-md
// // // //               transition
// // // //               hover:bg-orange-600
// // // //               active:scale-[0.99]
// // // //             "
// // // //           >
// // // //             Download Full Syllabus
// // // //           </button>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }
// // // "use client";

// // // import { useState } from "react";
// // // import { CourseHeroV2 } from "../CourseDetailsV2/CourseHeroV2";
// // // import ModuleSlider from "../CourseDetailsV2/ModuleSlider";
// // // import CourseSnapshot from "../CourseDetailsV2/CourseSnapshot";
// // // import ProjectsSection from "../CourseDetailsV2/ProjectSection";
// // // import CareerOutcomes from "../CourseDetailsV2/CareerOutcomes";
// // // import SelectedModuleDetails from "../CourseDetailsV2/SelectedModuleDetails";

// // // type OverviewSection = {
// // //   _id?: string;
// // //   heading: string;
// // //   description: string;
// // // };

// // // type ProjectItem = {
// // //   _id?: string;
// // //   label: string;
// // //   icon?: string;
// // //   media?: string;
// // // };

// // // type CourseItem = {
// // //   _id: string;
// // //   title: string;
// // //   mainHeading?: string;
// // //   imageURL?: string;
// // //   shortDescription?: string;
// // //   colorCode?: string;

// // //   overview?: {
// // //     title: string;
// // //     sections: OverviewSection[];
// // //   };

// // //   projectsAndCases?: {
// // //     title: string;
// // //     items: ProjectItem[];
// // //   };

// // //   duration?: {
// // //     value?: number | string;
// // //     unit?: string;
// // //   };

// // //   topics?: any[];
// // //   technologies?: any[];
// // //   tools?: any[];
// // //   skills?: any[];
// // //   careerOutcomes?: any[];
// // //   highlights?: any[];
// // //   projects?: any[];
// // // };

// // // interface CourseUIProps {
// // //   slug: string;
// // //   urlslug: string;

// // //   programSlug?: string;
// // //   subprogramsSlug?: string;
// // //   typeSlug?: string;

// // //   imageBanner?: string;

// // //   initialCourses?: CourseItem[];
// // // }

// // // export default function CourseUIV2({
// // //   slug,
// // //   urlslug,
// // //   programSlug,
// // //   subprogramsSlug,
// // //   typeSlug,
// // //   imageBanner,
// // //   initialCourses = [],
// // // }: CourseUIProps) {
// // //   const [activeModule, setActiveModule] = useState(0);

// // //   // Keep the existing BCA behavior.
// // //   if (slug.toLowerCase() === "bca") {
// // //     return null;
// // //   }

// // //   const allCourses = initialCourses;

// // //   if (!allCourses.length) {
// // //     return (
// // //       <div className="flex min-h-screen w-full items-center justify-center bg-[#05082B]">
// // //         <p className="text-white/80">No course modules found</p>
// // //       </div>
// // //     );
// // //   }

// // //   const safeActiveModule = Math.min(
// // //     activeModule,
// // //     Math.max(allCourses.length - 1, 0),
// // //   );

// // //   const currentModule = allCourses[safeActiveModule];

// // //   const totalProjects = allCourses.reduce(
// // //     (acc, course) => acc + (course.projects?.length || 0),
// // //     0,
// // //   );

// // //   const durationValue = currentModule?.duration?.value ?? 0;
// // //   const durationUnit = currentModule?.duration?.unit ?? "";

// // //   const durationText = `${durationValue} ${durationUnit}`.trim();

// // //   return (
// // //     <div className="relative min-h-screen w-full overflow-hidden bg-[#05082B]">
// // //       {/* =========================================================
// // //           PAGE BACKGROUND
// // //           ========================================================= */}
// // //       <div
// // //         aria-hidden="true"
// // //         className="
// // //           pointer-events-none
// // //           absolute
// // //           inset-0
// // //           bg-[#05082B]
// // //         "
// // //       />

// // //       {/* =========================================================
// // //           MAIN CONTENT
// // //           ========================================================= */}
// // //       <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 py-8 pb-24 sm:px-5 lg:px-6 lg:py-10">
// // //         {/* =======================================================
// // //             HERO + MODULE SLIDER

// // //             IMPORTANT:
// // //             imageBanner is used as a FULL background image here.

// // //             The previous implementation put the image at z-0 and
// // //             then placed another z-0 dark background over it. That
// // //             completely hid the laptop.

// // //             This version uses:
// // //               background image
// // //                     ↓
// // //               dark readability overlay
// // //                     ↓
// // //               hero content
// // //             ======================================================= */}
// // //         <section
// // //           className="
// // //             relative
// // //             isolate
// // //             overflow-hidden
// // //             rounded-[24px]
// // //             lg:rounded-[32px]
// // //           "
// // //           style={
// // //             imageBanner
// // //               ? {
// // //                   backgroundImage: `url("${imageBanner}")`,
// // //                   backgroundSize: "cover",
// // //                   backgroundPosition: "center right",
// // //                   backgroundRepeat: "no-repeat",
// // //                 }
// // //               : undefined
// // //           }
// // //         >
// // //           {/* FALLBACK BACKGROUND */}
// // //           <div
// // //             aria-hidden="true"
// // //             className="
// // //               pointer-events-none
// // //               absolute
// // //               inset-0
// // //               -z-30
// // //               bg-[#05082B]
// // //             "
// // //           />

// // //           {/* =====================================================
// // //               IMAGE LAYER

// // //               We keep this separate from the overlay so the image
// // //               cannot accidentally be hidden by a later background.
// // //               ===================================================== */}
// // //           {imageBanner && (
// // //             <div
// // //               aria-hidden="true"
// // //               className="
// // //                 pointer-events-none
// // //                 absolute
// // //                 inset-0
// // //                 -z-20
// // //                 bg-cover
// // //                 bg-no-repeat
// // //                 bg-[position:center_right]
// // //               "
// // //               style={{
// // //                 backgroundImage: `url("${imageBanner}")`,
// // //               }}
// // //             />
// // //           )}

// // //           {/* =====================================================
// // //               LEFT READABILITY OVERLAY

// // //               Keeps the text area dark while leaving the laptop
// // //               visible on the right.
// // //               ===================================================== */}
// // //           <div
// // //             aria-hidden="true"
// // //             className="
// // //               pointer-events-none
// // //               absolute
// // //               inset-0
// // //               -z-10
// // //               bg-gradient-to-r
// // //               from-[#05082B]
// // //               via-[#05082B]/90
// // //               via-[55%]
// // //               to-[#05082B]/10
// // //             "
// // //           />

// // //           {/* Bottom blend */}
// // //           <div
// // //             aria-hidden="true"
// // //             className="
// // //               pointer-events-none
// // //               absolute
// // //               inset-x-0
// // //               bottom-0
// // //               z-0
// // //               h-32
// // //               bg-gradient-to-t
// // //               from-[#05082B]/80
// // //               to-transparent
// // //             "
// // //           />

// // //           {/* =====================================================
// // //               HERO CONTENT
// // //               ===================================================== */}
// // //           <div className="relative z-10">
// // //             <CourseHeroV2
// // //               title={slug.replace(/-/g, " ").toUpperCase()}
// // //               description={
// // //                 currentModule?.shortDescription ||
// // //                 "Become a Job Ready Developer"
// // //               }
// // //               imageURL={currentModule?.imageURL}
// // //               duration={durationText}
// // //               projectsCount={totalProjects}
// // //             />

// // //             {/* MODULE SLIDER */}
// // //             <div className="mt-2 px-0 pb-3">
// // //               <ModuleSlider
// // //                 modules={allCourses}
// // //                 activeIndex={safeActiveModule}
// // //                 onChange={setActiveModule}
// // //               />
// // //             </div>
// // //           </div>
// // //         </section>

// // //         {/* =======================================================
// // //             COURSE DETAILS
// // //             ======================================================= */}
// // //         <section
// // //           className="
// // //             mt-4
// // //             rounded-[20px]
// // //             bg-gradient-to-br
// // //             from-[#EAF0FF]
// // //             to-[#F8FAFF]
// // //             p-4
// // //             shadow-2xl
// // //             lg:rounded-[32px]
// // //             lg:p-6
// // //           "
// // //         >
// // //           <div
// // //             className="
// // //               mt-2
// // //               grid
// // //               gap-4
// // //               lg:grid-cols-[280px_1fr_350px]
// // //               lg:gap-6
// // //             "
// // //           >
// // //             {/* LEFT SIDEBAR */}
// // //             <aside className="hidden space-y-6 lg:block">
// // //               <CourseSnapshot
// // //                 modulesCount={allCourses.length}
// // //                 projectsCount={currentModule?.projects?.length || 0}
// // //                 duration={durationText}
// // //                 highlights={currentModule?.highlights || []}
// // //               />
// // //             </aside>

// // //             {/* CENTER CONTENT */}
// // //             <main className="min-w-0">
// // //               <SelectedModuleDetails
// // //                 module={currentModule}
// // //                 moduleIndex={safeActiveModule}
// // //               />
// // //             </main>

// // //             {/* RIGHT SIDEBAR */}
// // //             <aside className="min-w-0 space-y-6">
// // //               <ProjectsSection
// // //                 projects={currentModule?.projects || []}
// // //               />

// // //               <CareerOutcomes
// // //                 careers={currentModule?.careerOutcomes || []}
// // //               />
// // //             </aside>
// // //           </div>
// // //         </section>

// // //         {/* =======================================================
// // //             MOBILE DOWNLOAD CTA
// // //             ======================================================= */}
// // //         <div
// // //           className="
// // //             fixed
// // //             bottom-0
// // //             left-0
// // //             right-0
// // //             z-50
// // //             border-t
// // //             bg-white
// // //             p-3
// // //             shadow-[0_-8px_30px_rgba(0,0,0,0.12)]
// // //             lg:hidden
// // //           "
// // //         >
// // //           <button
// // //             type="button"
// // //             className="
// // //               w-full
// // //               rounded-xl
// // //               bg-orange-500
// // //               py-3
// // //               font-semibold
// // //               text-white
// // //               shadow-md
// // //               transition
// // //               hover:bg-orange-600
// // //               active:scale-[0.99]
// // //             "
// // //           >
// // //             Download Full Syllabus
// // //           </button>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // "use client";

// // import { useState } from "react";
// // import { CourseHeroV2 } from "../CourseDetailsV2/CourseHeroV2";
// // import ModuleSlider from "../CourseDetailsV2/ModuleSlider";
// // import CourseSnapshot from "../CourseDetailsV2/CourseSnapshot";
// // import ProjectsSection from "../CourseDetailsV2/ProjectSection";
// // import CareerOutcomes from "../CourseDetailsV2/CareerOutcomes";
// // import SelectedModuleDetails from "../CourseDetailsV2/SelectedModuleDetails";

// // type OverviewSection = {
// //   _id?: string;
// //   heading: string;
// //   description: string;
// // };

// // type ProjectItem = {
// //   _id?: string;
// //   label: string;
// //   icon?: string;
// //   media?: string;
// // };

// // type CourseItem = {
// //   _id: string;
// //   title: string;
// //   mainHeading?: string;
// //   imageURL?: string;
// //   shortDescription?: string;
// //   colorCode?: string;

// //   overview?: {
// //     title: string;
// //     sections: OverviewSection[];
// //   };

// //   projectsAndCases?: {
// //     title: string;
// //     items: ProjectItem[];
// //   };

// //   duration?: {
// //     value?: number | string;
// //     unit?: string;
// //   };

// //   topics?: any[];
// //   technologies?: any[];
// //   tools?: any[];
// //   skills?: any[];
// //   careerOutcomes?: any[];
// //   highlights?: any[];
// //   projects?: any[];
// // };

// // interface CourseUIProps {
// //   slug: string;
// //   urlslug: string;
// //   programSlug?: string;
// //   subprogramsSlug?: string;
// //   typeSlug?: string;

// //   // Kept for compatibility with CourseUIServer.
// //   imageBanner?: string;

// //   initialCourses?: CourseItem[];
// // }

// // export default function CourseUIV2({
// //   slug,
// //   imageBanner,
// //   initialCourses = [],
// // }: CourseUIProps) {
// //   const [activeModule, setActiveModule] = useState(0);

// //   if (slug.toLowerCase() === "bca") {
// //     return null;
// //   }

// //   if (!initialCourses.length) {
// //     return (
// //       <div className="flex min-h-screen w-full items-center justify-center bg-[#05082B] text-white">
// //         No course modules found
// //       </div>
// //     );
// //   }

// //   const safeIndex = Math.min(activeModule, initialCourses.length - 1);
// //   const currentModule = initialCourses[safeIndex];

// //   const totalProjects = initialCourses.reduce(
// //     (total, course) => total + (course.projects?.length || 0),
// //     0,
// //   );

// //   const duration = `${currentModule?.duration?.value ?? 0} ${
// //     currentModule?.duration?.unit ?? ""
// //   }`.trim();

// //   /*
// //    * IMPORTANT
// //    *
// //    * The laptop artwork must be a REAL IMAGE ELEMENT.
// //    *
// //    * Do not use it as a background on CourseHeroV2.
// //    * This makes sizing/positioning much more predictable.
// //    *
// //    * If the API sends imageBanner, it is used.
// //    * Otherwise we fall back to:
// //    *
// //    * /images/course-hero-bg.png
// //    *
// //    * Put your 1536x1024 laptop artwork at:
// //    * public/images/course-hero-bg.png
// //    */
// //   const heroArtwork = imageBanner || "/images/backGround_demo.png";

// //   return (
// //     <div className="relative min-h-screen w-full overflow-hidden bg-[#05082B]">
// //       <div className="mx-auto w-full max-w-[1400px] px-4 py-8 pb-24 sm:px-5 lg:px-6 lg:py-10">
// //         {/* =========================================================
// //             HERO AREA
// //             ========================================================= */}
// //         <section
// //           className="
// //             relative
// //             isolate
// //             overflow-hidden
// //             rounded-[24px]
// //             bg-[#05082B]
// //             lg:rounded-[32px]
// //           "
// //         >
// //           {/* Base background */}
// //           <div className="absolute inset-0 -z-30 bg-[#05082B]" />

// //           {/* =======================================================
// //               LAPTOP ARTWORK

// //               Use <img>, NOT background-image.

// //               This is the important fix.

// //               The artwork is kept on the RIGHT and is allowed to
// //               occupy roughly 70% of the hero width.

// //               object-contain means the complete artwork keeps its
// //               aspect ratio instead of getting cropped.
// //               ======================================================= */}
// //           <img
// //             src={heroArtwork}
// //             alt=""
// //             aria-hidden="true"
// //             className="
// //               pointer-events-none
// //               absolute
// //               right-[-4%]
// //               top-0
// //               z-0
// //               h-full
// //               w-[72%]
// //               max-w-none
// //               object-contain
// //               object-right
// //               opacity-100
// //             "
// //           />

// //           {/* =======================================================
// //               DARK LEFT OVERLAY

// //               Only the left side needs to be darkened for text.
// //               The right side stays visible so the laptop is obvious.
// //               ======================================================= */}
// //           <div
// //             aria-hidden="true"
// //             className="
// //               pointer-events-none
// //               absolute
// //               inset-0
// //               z-[1]
// //               bg-gradient-to-r
// //               from-[#05082B]
// //               via-[#05082B]/95
// //               via-[48%]
// //               to-transparent
// //             "
// //           />

// //           {/* Slight bottom blend */}
// //           <div
// //             aria-hidden="true"
// //             className="
// //               pointer-events-none
// //               absolute
// //               inset-x-0
// //               bottom-0
// //               z-[1]
// //               h-24
// //               bg-gradient-to-t
// //               from-[#05082B]/70
// //               to-transparent
// //             "
// //           />

// //           {/* =======================================================
// //               HERO CONTENT
// //               ======================================================= */}
// //           <div className="relative z-10">
// //             <CourseHeroV2
// //               title={slug.replace(/-/g, " ").toUpperCase()}
// //               description={
// //                 currentModule?.shortDescription ||
// //                 "Become a Job Ready Developer"
// //               }
// //               imageURL={currentModule?.imageURL}
// //               duration={duration}
// //               projectsCount={totalProjects}
// //             />

// //             {/* =====================================================
// //                 MODULE SLIDER
// //                 ===================================================== */}
// //             <div className="relative z-20 mt-2 px-0 pb-3">
// //               <ModuleSlider
// //                 modules={initialCourses}
// //                 activeIndex={safeIndex}
// //                 onChange={setActiveModule}
// //               />
// //             </div>
// //           </div>
// //         </section>

// //         {/* =========================================================
// //             COURSE DETAILS
// //             ========================================================= */}
// //         <section
// //           className="
// //             mt-4
// //             rounded-[20px]
// //             bg-gradient-to-br
// //             from-[#EAF0FF]
// //             to-[#F8FAFF]
// //             p-4
// //             shadow-2xl
// //             lg:rounded-[32px]
// //             lg:p-6
// //           "
// //         >
// //           <div
// //             className="
// //               mt-2
// //               grid
// //               gap-4
// //               lg:grid-cols-[280px_1fr_350px]
// //               lg:gap-6
// //             "
// //           >
// //             <aside className="hidden space-y-6 lg:block">
// //               <CourseSnapshot
// //                 modulesCount={initialCourses.length}
// //                 projectsCount={currentModule?.projects?.length || 0}
// //                 duration={duration}
// //                 highlights={currentModule?.highlights || []}
// //               />
// //             </aside>

// //             <main className="min-w-0">
// //               <SelectedModuleDetails
// //                 module={currentModule}
// //                 moduleIndex={safeIndex}
// //               />
// //             </main>

// //             <aside className="min-w-0 space-y-6">
// //               <ProjectsSection
// //                 projects={currentModule?.projects || []}
// //               />

// //               <CareerOutcomes
// //                 careers={currentModule?.careerOutcomes || []}
// //               />
// //             </aside>
// //           </div>
// //         </section>

// //         {/* Mobile CTA */}
// //         <div
// //           className="
// //             fixed
// //             bottom-0
// //             left-0
// //             right-0
// //             z-50
// //             border-t
// //             bg-white
// //             p-3
// //             shadow-[0_-8px_30px_rgba(0,0,0,0.12)]
// //             lg:hidden
// //           "
// //         >
// //           <button
// //             type="button"
// //             className="
// //               w-full
// //               rounded-xl
// //               bg-orange-500
// //               py-3
// //               font-semibold
// //               text-white
// //               shadow-md
// //             "
// //           >
// //             Download Full Syllabus
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// import { useEffect, useRef, useState } from "react";
// import { CourseHeroV2 } from "../CourseDetailsV2/CourseHeroV2";
// import ModuleSlider from "../CourseDetailsV2/ModuleSlider";
// import CourseSnapshot from "../CourseDetailsV2/CourseSnapshot";
// import ProjectsSection from "../CourseDetailsV2/ProjectSection";
// import CareerOutcomes from "../CourseDetailsV2/CareerOutcomes";
// import SelectedModuleDetails from "../CourseDetailsV2/SelectedModuleDetails";

// type OverviewSection = {
//   _id?: string;
//   heading: string;
//   description: string;
// };

// type ProjectItem = {
//   _id?: string;
//   label: string;
//   icon?: string;
//   media?: string;
// };

// type CourseItem = {
//   _id: string;
//   title: string;
//   mainHeading?: string;
//   imageURL?: string;
//   shortDescription?: string;
//   colorCode?: string;

//   overview?: {
//     title: string;
//     sections: OverviewSection[];
//   };

//   projectsAndCases?: {
//     title: string;
//     items: ProjectItem[];
//   };

//   duration?: {
//     value?: number | string;
//     unit?: string;
//   };

//   topics?: any[];
//   technologies?: any[];
//   tools?: any[];
//   skills?: any[];
//   careerOutcomes?: any[];
//   highlights?: any[];
//   projects?: any[];
// };

// interface CourseUIProps {
//   slug: string;
//   urlslug: string;
//   programSlug?: string;
//   subprogramsSlug?: string;
//   typeSlug?: string;

//   // Kept for compatibility with CourseUIServer.
//   imageBanner?: string;

//   initialCourses?: CourseItem[];
// }

// export default function CourseUIV2({
//   slug,
//   imageBanner,
//   initialCourses = [],
// }: CourseUIProps) {
//   const [activeModule, setActiveModule] = useState(0);

//   if (slug.toLowerCase() === "bca") {
//     return null;
//   }

//   if (!initialCourses.length) {
//     return (
//       <div className="flex min-h-screen w-full items-center justify-center bg-[#05082B] text-white">
//         No course modules found
//       </div>
//     );
//   }

//   const safeIndex = Math.min(activeModule, initialCourses.length - 1);
//   const currentModule = initialCourses[safeIndex];

//   const totalProjects = initialCourses.reduce(
//     (total, course) => total + (course.projects?.length || 0),
//     0,
//   );

//   const duration = `${currentModule?.duration?.value ?? 0} ${
//     currentModule?.duration?.unit ?? ""
//   }`.trim();
//   // Refs for measuring the real rendered position of the laptop artwork
//   const heroSectionRef = useRef<HTMLElement>(null);
//   const heroImgRef = useRef<HTMLImageElement>(null);

//   // Pixel rect of the "screen" region, computed live from the actual
//   // rendered laptop image (accounts for object-contain + object-right)
//   const [screenRect, setScreenRect] = useState<{
//     left: number;
//     top: number;
//     width: number;
//     height: number;
//   } | null>(null);

//   useEffect(() => {
//     const img = heroImgRef.current;
//     const container = heroSectionRef.current;
//     if (!img || !container) return;

//     // Screen region measured as a % of the ORIGINAL laptop artwork
//     // (605x568 reference). If you swap the artwork file, re-measure these.
//     // const SCREEN = {
//     //   leftPct: 0.355,
//     //   topPct: 0.405,
//     //   widthPct: 0.45,
//     //   heightPct: 0.245,
//     // };
// // const SCREEN = {
// //   // Laptop display region
// //   leftPct: 0.665,
// //   topPct: 0.22,
// //   widthPct: 0.235,
// //   heightPct: 0.33,
// // };

// const SCREEN = {
//   leftPct: 0.700,
//   topPct: 0.145,
//   widthPct: 0.195,
//   heightPct: 0.29,
// };

//     const update = () => {
//       if (!img.naturalWidth || !img.naturalHeight) return;

//       const boxRect = img.getBoundingClientRect(); // the <img>'s own box (w-[72%] h-full)
//       const containerRect = container.getBoundingClientRect();

//       const boxRatio = boxRect.width / boxRect.height;
//       const imgRatio = img.naturalWidth / img.naturalHeight;

//       // How object-contain actually renders the pixels inside that box
//       let renderW: number, renderH: number;
//       if (imgRatio > boxRatio) {
//         renderW = boxRect.width;
//         renderH = boxRect.width / imgRatio;
//       } else {
//         renderH = boxRect.height;
//         renderW = boxRect.height * imgRatio;
//       }

//       // object-right center => all leftover space goes to the left, vertical is centered
//       const offsetX = boxRect.width - renderW;
//       const offsetY = (boxRect.height - renderH) / 2;

//       const imgLeft = boxRect.left - containerRect.left + offsetX;
//       const imgTop = boxRect.top - containerRect.top + offsetY;

//       setScreenRect({
//         left: imgLeft + SCREEN.leftPct * renderW,
//         top: imgTop + SCREEN.topPct * renderH,
//         width: SCREEN.widthPct * renderW,
//         height: SCREEN.heightPct * renderH,
//       });
//     };

//     update();

//     const ro = new ResizeObserver(update);
//     ro.observe(img);
//     ro.observe(container);
//     window.addEventListener("resize", update);
//     img.addEventListener("load", update);

//     return () => {
//       ro.disconnect();
//       window.removeEventListener("resize", update);
//       img.removeEventListener("load", update);
//     };
//   }, []);
//   /*
//    * IMPORTANT
//    *
//    * The laptop artwork must be a REAL IMAGE ELEMENT.
//    *
//    * Do not use it as a background on CourseHeroV2.
//    * This makes sizing/positioning much more predictable.
//    *
//    * If the API sends imageBanner, it is used.
//    * Otherwise we fall back to:
//    *
//    * /images/course-hero-bg.png
//    *
//    * Put your 1536x1024 laptop artwork at:
//    * public/images/course-hero-bg.png
//    */
//   const heroArtwork = imageBanner || "/images/background_demon2.png";

//   return (
//     <div className="relative min-h-screen w-full overflow-hidden bg-[#05082B]">
//       <div className="mx-auto w-full max-w-[1400px] px-4 py-8 pb-24 sm:px-5 lg:px-6 lg:py-10">
//         {/* =========================================================
//             HERO AREA
//             ========================================================= */}
//         <section
//           ref={heroSectionRef}
//           className="
//     relative
//     isolate
//     overflow-hidden
//     rounded-[24px]
//     bg-[#05082B]
//     lg:rounded-[32px]
//   "
//         >
//           {/* Base background */}
//           <div className="absolute inset-0 -z-30 bg-[#05082B]" />

//           <img
//             ref={heroImgRef}
//             src={heroArtwork}
//             alt=""
//             aria-hidden="true"
//             className="
//       pointer-events-none
//       absolute
//       right-[-4%]
//       top-0
//       z-0
//       h-full
//       w-[72%]
//       max-w-none
//       object-contain
//       object-right
//       opacity-100
//     "
//           />

//           {/* =======================================================
//               LAPTOP ARTWORK

//               Use <img>, NOT background-image.

//               This is the important fix.

//               The artwork is kept on the RIGHT and is allowed to
//               occupy roughly 70% of the hero width.

//               object-contain means the complete artwork keeps its
//               aspect ratio instead of getting cropped.
//               ======================================================= */}
//           {/* <img
//             src={heroArtwork}
//             alt=""
//             aria-hidden="true"
//             className="
//               pointer-events-none
//               absolute
//               right-[-4%]
//               top-0
//               z-0
//               h-full
//               w-[72%]
//               max-w-none
//               object-contain
//               object-right
//               opacity-100
//             "
//           /> */}

//           {/* =======================================================
//               TECHNOLOGY DISPLAY

//               The active module technology is rendered directly
//               inside the laptop screen instead of floating as a
//               separate chip. The angled frame follows the laptop
//               artwork and scales with the hero.
//               ======================================================= */}
//           {/* {currentModule?.imageURL && (
//             <div
//               aria-hidden="true"
//               className="
//                 pointer-events-none
//                 absolute
//                 right-[7.5%]
//                 top-[18%]
//                 z-[2]
//                 h-[30%]
//                 w-[20%]
//                 overflow-hidden
//                 rounded-[10px]
//                 border
//                 border-cyan-300/20
//                 bg-[#07113f]/55
//                 shadow-[0_0_30px_rgba(37,99,235,0.16)]
//                 backdrop-blur-[2px]
//                 [clip-path:polygon(8%_3%,96%_0%,90%_96%,0%_90%)]
//                 [transform:perspective(900px)_rotateY(-7deg)_rotateZ(1deg)]
//                 lg:rounded-[14px]
//               "
//             >
//               <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(37,99,235,0.22),transparent_58%)]" />

//               <div className="relative flex h-full w-full flex-col items-center justify-center px-3 py-2 text-center">
//                 <div className="mb-2 text-[8px] font-semibold uppercase tracking-[0.28em] text-cyan-300/80 sm:text-[9px] lg:text-[10px]">
//                   Current Technology
//                 </div>

//                 <div className="flex h-[52%] w-[52%] items-center justify-center rounded-full border border-white/10 bg-white/10 shadow-[0_0_24px_rgba(59,130,246,0.18)]">
//                   <img
//                     src={currentModule.imageURL}
//                     alt=""
//                     className="h-[68%] w-[68%] object-contain drop-shadow-[0_5px_12px_rgba(0,0,0,0.5)]"
//                   />
//                 </div>

//                 <div className="mt-2 max-w-full truncate text-[10px] font-bold text-white sm:text-xs lg:text-sm">
//                   {currentModule.title}
//                 </div>
//               </div>
//             </div>
//           )} */}
//           {currentModule?.imageURL && screenRect && (
//             <div
//               aria-hidden="true"
//               style={{
//                 position: "absolute",
//                 left: screenRect.left,
//                 top: screenRect.top,
//                 width: screenRect.width,
//                 height: screenRect.height,

//                 transformOrigin: "center center",

//                 // Actual laptop-screen perspective
//                 transform:
//                   "perspective(900px) rotateY(-7deg) rotateX(3deg) rotateZ(10deg) scaleX(0.96)",

//                 zIndex: 3,
//               }}
//               className="
//       pointer-events-none
//       overflow-hidden
//       rounded-[4px]
//       bg-[#07113f]/25
//       shadow-[inset_0_0_18px_rgba(59,130,246,0.10)]
//     "
//             >
//               {/* subtle screen glow */}
//               <div
//                 className="
//         absolute
//         inset-0
//         bg-[radial-gradient(
//           ellipse_at_center,
//           rgba(59,130,246,0.12),
//           transparent_70%
//         )]
//       "
//               />

//               {/* screen reflection */}
//               <div
//                 className="
//         absolute

//         inset-0
//         bg-transparent from transparent to
//         via-transparent
//         to-transparent
//       "
//               />

//               {/* content */}
//               <div
//                 className="
//         relative
//         flex
//         h-full
//         w-full
//         flex-col
//         items-center
//         justify-center
//         text-center
//         px-2
//       "
//               >
//                 {/* <div
//                   className="
//           text-[5px]
//           font-semibold
//           uppercase
//           tracking-[0.25em]
//           text-cyan-300/70
//           sm:text-[6px]
//           lg:text-[7px]
//         "
//                 >
//                   CURRENT TECHNOLOGY
//                 </div> */}

//                 <img
//                   src={currentModule.imageURL}
//                   alt=""
//                   className="
//           mt-1
//           h-[58%]
//           w-[58%]
//           object-contain
//           drop-shadow-[0_0_10px_rgba(59,130,246,0.25)]
//         "
//                 />

//                 <div
//                   className="
//           mt-1
//           max-w-[88%]
//           truncate
//           text-[6px]
//           font-medium
//           leading-tight
//           text-white/90
//           sm:text-[7px]
//           lg:text-[8px]
//         "
//                 >
//                   {currentModule.title}
//                 </div>
//               </div>
//             </div>
//           )}
//           {/* =======================================================
//               DARK LEFT OVERLAY

//               Only the left side needs to be darkened for text.
//               The right side stays visible so the laptop is obvious.
//               ======================================================= */}
//           <div
//             aria-hidden="true"
//             className="
//               pointer-events-none
//               absolute
//               inset-0
//               z-[1]
//               bg-gradient-to-r
//               from-[#05082B]
//               via-[#05082B]/95
//               via-[48%]
//               to-transparent
//             "
//           />

//           {/* Slight bottom blend */}
//           <div
//             aria-hidden="true"
//             className="
//               pointer-events-none
//               absolute
//               inset-x-0
//               bottom-0
//               z-[1]
//               h-24
//               bg-gradient-to-t
//               from-[#05082B]/70
//               to-transparent
//             "
//           />

//           {/* =======================================================
//               HERO CONTENT
//               ======================================================= */}
//           <div className="relative z-10">
//             <CourseHeroV2
//               title={slug.replace(/-/g, " ").toUpperCase()}
//               description={
//                 currentModule?.shortDescription ||
//                 "Become a Job Ready Developer"
//               }
//               imageURL={currentModule?.imageURL}
//               duration={duration}
//               projectsCount={totalProjects}
//             />

//             {/* =====================================================
//                 MODULE SLIDER
//                 ===================================================== */}
//             <div className="relative z-20 mt-2 px-0 pb-3">
//               <ModuleSlider
//                 modules={initialCourses}
//                 activeIndex={safeIndex}
//                 onChange={setActiveModule}
//               />
//             </div>
//           </div>
//         </section>

//         {/* =========================================================
//             COURSE DETAILS
//             ========================================================= */}
//         <section
//           className="
//             mt-4
//             rounded-[20px]
//             bg-gradient-to-br
//             from-[#EAF0FF]
//             to-[#F8FAFF]
//             p-4
//             shadow-2xl
//             lg:rounded-[32px]
//             lg:p-6
//           "
//         >
//           <div
//             className="
//               mt-2
//               grid
//               gap-4
//               lg:grid-cols-[280px_1fr_350px]
//               lg:gap-6
//             "
//           >
//             <aside className="hidden space-y-6 lg:block">
//               <CourseSnapshot
//                 modulesCount={initialCourses.length}
//                 projectsCount={currentModule?.projects?.length || 0}
//                 duration={duration}
//                 highlights={currentModule?.highlights || []}
//               />
//             </aside>

//             <main className="min-w-0">
//               <SelectedModuleDetails
//                 module={currentModule}
//                 moduleIndex={safeIndex}
//               />
//             </main>

//             <aside className="min-w-0 space-y-6">
//               <ProjectsSection projects={currentModule?.projects || []} />

//               <CareerOutcomes careers={currentModule?.careerOutcomes || []} />
//             </aside>
//           </div>
//         </section>

//         {/* Mobile CTA */}
//         <div
//           className="
//             fixed
//             bottom-0
//             left-0
//             right-0
//             z-50
//             border-t
//             bg-white
//             p-3
//             shadow-[0_-8px_30px_rgba(0,0,0,0.12)]
//             lg:hidden
//           "
//         >
//           <button
//             type="button"
//             className="
//               w-full
//               rounded-xl
//               bg-orange-500
//               py-3
//               font-semibold
//               text-white
//               shadow-md
//             "
//           >
//             Download Full Syllabus
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import { CourseHeroV2 } from "../CourseDetailsV2/CourseHeroV2";
import ModuleSlider from "../CourseDetailsV2/ModuleSlider";
import CourseSnapshot from "../CourseDetailsV2/CourseSnapshot";
import ProjectsSection from "../CourseDetailsV2/ProjectSection";
import CareerOutcomes from "../CourseDetailsV2/CareerOutcomes";
import SelectedModuleDetails from "../CourseDetailsV2/SelectedModuleDetails";

type OverviewSection = {
  _id?: string;
  heading: string;
  description: string;
};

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
  shortDescription?: string;
  colorCode?: string;

  overview?: {
    title: string;
    sections: OverviewSection[];
  };

  projectsAndCases?: {
    title: string;
    items: ProjectItem[];
  };

  duration?: {
    value?: number | string;
    unit?: string;
  };

  topics?: any[];
  technologies?: any[];
  tools?: any[];
  skills?: any[];
  careerOutcomes?: any[];
  highlights?: any[];
  projects?: any[];
};

interface CourseUIProps {
  slug: string;
  urlslug: string;
  programSlug?: string;
  subprogramsSlug?: string;
  typeSlug?: string;

  // Kept for compatibility with CourseUIServer.
  imageBanner?: string;

  initialCourses?: CourseItem[];
}

export default function CourseUIV2({
  slug,
  imageBanner,
  initialCourses = [],
}: CourseUIProps) {
  const [activeModule, setActiveModule] = useState(0);

  if (slug.toLowerCase() === "bca") {
    return null;
  }

  if (!initialCourses.length) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-[#05082B] text-white">
        No course modules found
      </div>
    );
  }

  const safeIndex = Math.min(activeModule, initialCourses.length - 1);
  const currentModule = initialCourses[safeIndex];

  const totalProjects = initialCourses.reduce(
    (total, course) => total + (course.projects?.length || 0),
    0,
  );

  const duration = `${currentModule?.duration?.value ?? 0} ${
    currentModule?.duration?.unit ?? ""
  }`.trim();
  // Refs for measuring the real rendered position of the laptop artwork
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);

  // Pixel rect of the "screen" region, computed live from the actual
  // rendered laptop image (accounts for object-contain + object-right)
  const [screenRect, setScreenRect] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);

  useEffect(() => {
    const img = heroImgRef.current;
    const container = heroSectionRef.current;
    if (!img || !container) return;

    // Screen region measured as a % of the ORIGINAL laptop artwork
    // (605x568 reference). If you swap the artwork file, re-measure these.
    // const SCREEN = {
    //   leftPct: 0.355,
    //   topPct: 0.405,
    //   widthPct: 0.45,
    //   heightPct: 0.245,
    // };
    // const SCREEN = {
    //   // Laptop display region
    //   leftPct: 0.665,
    //   topPct: 0.22,
    //   widthPct: 0.235,
    //   heightPct: 0.33,
    // };
 
  const SCREEN = {
    leftPct: 0.38,
    topPct: 0.25,
    widthPct: 0.395,
    heightPct: 0.29,
  };

    const update = () => {
      if (!img.naturalWidth || !img.naturalHeight) return;

      const boxRect = img.getBoundingClientRect(); // the <img>'s own box (w-[72%] h-full)
      const containerRect = container.getBoundingClientRect();

      const boxRatio = boxRect.width / boxRect.height;
      const imgRatio = img.naturalWidth / img.naturalHeight;

      // How object-contain actually renders the pixels inside that box
      let renderW: number, renderH: number;
      if (imgRatio > boxRatio) {
        renderW = boxRect.width;
        renderH = boxRect.width / imgRatio;
      } else {
        renderH = boxRect.height;
        renderW = boxRect.height * imgRatio;
      }

      // object-right center => all leftover space goes to the left, vertical is centered
      const offsetX = boxRect.width - renderW;
      const offsetY = (boxRect.height - renderH) / 2;

      const imgLeft = boxRect.left - containerRect.left + offsetX;
      const imgTop = boxRect.top - containerRect.top + offsetY;

      setScreenRect({
        left: imgLeft + SCREEN.leftPct * renderW,
        top: imgTop + SCREEN.topPct * renderH,
        width: SCREEN.widthPct * renderW,
        height: SCREEN.heightPct * renderH,
      });
    };

    update();

    const ro = new ResizeObserver(update);
    ro.observe(img);
    ro.observe(container);
    window.addEventListener("resize", update);
    img.addEventListener("load", update);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
      img.removeEventListener("load", update);
    };
  }, []);
  /*
   * IMPORTANT
   *
   * The laptop artwork must be a REAL IMAGE ELEMENT.
   *
   * Do not use it as a background on CourseHeroV2.
   * This makes sizing/positioning much more predictable.
   *
   * If the API sends imageBanner, it is used.
   * Otherwise we fall back to:
   *
   * /images/course-hero-bg.png
   *
   * Put your 1536x1024 laptop artwork at:
   * public/images/course-hero-bg.png
   */
  // The source artwork may contain a baked-in dark rectangle.
  // The CSS blend + masks below make that background visually dissolve
  // into the #05082B hero instead of showing a separate image box.
  const heroArtwork =  "/images/background_demo5.png";

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#05082B]">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-8 pb-24 sm:px-5 lg:px-6 lg:py-10">
        {/* =========================================================
            HERO AREA
            ========================================================= */}
        <section
          ref={heroSectionRef}
          className="
    relative
    isolate
    overflow-hidden
    rounded-[24px]
  
    lg:rounded-[32px]
  "
        >
          {/* Base background */}
          {/* <div className="absolute inset-0 -z-30 bg-[#05082B]" /> */}

          <img
            ref={heroImgRef}
            src={heroArtwork}
            alt=""
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              right-[2%]
              top-0
              z-0
              h-full
              w-[42%]
              max-w-none
              select-none
              object-contain
              object-right
              mix-blend-screen
              opacity-[0.96]
            "
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,.08) 7%, rgba(0,0,0,.72) 18%, #000 29%, #000 84%, rgba(0,0,0,.65) 94%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 7%, #000 83%, rgba(0,0,0,.72) 93%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,.08) 7%, rgba(0,0,0,.72) 18%, #000 29%, #000 84%, rgba(0,0,0,.65) 94%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 7%, #000 83%, rgba(0,0,0,.72) 93%, transparent 100%)",
              maskComposite: "intersect",
              WebkitMaskComposite: "source-in",
            }}
          />

          {/* =======================================================
              LAPTOP ARTWORK

              Use <img>, NOT background-image.

              This is the important fix.

              The artwork is kept on the RIGHT and is allowed to
              occupy roughly 70% of the hero width.

              object-contain means the complete artwork keeps its
              aspect ratio instead of getting cropped.
              ======================================================= */}
          {/* <img
            src={heroArtwork}
            alt=""
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              right-[-4%]
              top-0
              z-0
              h-full
              w-[72%]
              max-w-none
              object-contain
              object-right
              opacity-100
            "
          /> */}

          {/* Extra blend to hide any remaining rectangular edge from the source artwork */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
              z-[1]
              bg-[radial-gradient(ellipse_65%_100%_at_83%_45%,transparent_0%,transparent_55%,rgba(5,8,43,0.20)_72%,#05082B_100%)]
            "
          />

          {/* =======================================================
              TECHNOLOGY DISPLAY

              The active module technology is rendered directly
              inside the laptop screen instead of floating as a
              separate chip. The angled frame follows the laptop
              artwork and scales with the hero.
              ======================================================= */}
          {/* {currentModule?.imageURL && (
            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                right-[7.5%]
                top-[18%]
                z-[2]
                h-[30%]
                w-[20%]
                overflow-hidden
                rounded-[10px]
                border
                border-cyan-300/20
                bg-[#07113f]/55
                shadow-[0_0_30px_rgba(37,99,235,0.16)]
                backdrop-blur-[2px]
                [clip-path:polygon(8%_3%,96%_0%,90%_96%,0%_90%)]
                [transform:perspective(900px)_rotateY(-7deg)_rotateZ(1deg)]
                lg:rounded-[14px]
              "
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(37,99,235,0.22),transparent_58%)]" />

              <div className="relative flex h-full w-full flex-col items-center justify-center px-3 py-2 text-center">
                <div className="mb-2 text-[8px] font-semibold uppercase tracking-[0.28em] text-cyan-300/80 sm:text-[9px] lg:text-[10px]">
                  Current Technology
                </div>

                <div className="flex h-[52%] w-[52%] items-center justify-center rounded-full border border-white/10 bg-white/10 shadow-[0_0_24px_rgba(59,130,246,0.18)]">
                  <img
                    src={currentModule.imageURL}
                    alt=""
                    className="h-[68%] w-[68%] object-contain drop-shadow-[0_5px_12px_rgba(0,0,0,0.5)]"
                  />
                </div>

                <div className="mt-2 max-w-full truncate text-[10px] font-bold text-white sm:text-xs lg:text-sm">
                  {currentModule.title}
                </div>
              </div>
            </div>
          )} */}
          {currentModule?.imageURL && screenRect && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                left: screenRect.left,
                top: screenRect.top,
                width: screenRect.width,
                height: screenRect.height,

                transformOrigin: "center center",

                // Actual laptop-screen perspective
                transform:
                  "perspective(900px) rotateY(-7deg) rotateX(3deg) rotateZ(12deg) scaleX(0.96)",

                zIndex: 4,
              }}
              className="
      pointer-events-none
      overflow-hidden
      rounded-[4px]
      bg-[#07113f]/25
      shadow-[inset_0_0_18px_rgba(59,130,246,0.10)]
    "
            >
              {/* subtle screen glow */}
              <div
                className="
        absolute
        inset-0
        bg-[radial-gradient(
          ellipse_at_center,
          rgba(59,130,246,0.12),
          transparent_70%
        )]
      "
              />

              {/* screen reflection */}
              <div
                className="
        absolute
        
        inset-0
        bg-transparent from transparent to
        via-transparent
        to-transparent
      "
              />

              {/* content */}
              <div
                className="
        relative
        flex
        h-full
        w-full
        flex-col
        items-center
        justify-center
        text-center
        px-2
      "
              >
                {/* <div
                  className="
          text-[5px]
          font-semibold
          uppercase
          tracking-[0.25em]
          text-cyan-300/70
          sm:text-[6px]
          lg:text-[7px]
        "
                >
                  CURRENT TECHNOLOGY
                </div> */}

                <img
                  src={imageBanner || currentModule.imageURL}
                  alt={imageBanner ||currentModule.imageURL}
                  className="
          mt-1
          h-[58%]
          w-[58%]
          object-contain
          drop-shadow-[0_0_10px_rgba(59,130,246,0.25)]
        "
                />

                <div
                  className="
          mt-1
          max-w-[88%]
          truncate
          text-[6px]
          font-medium
          leading-tight
          text-white/90
          sm:text-[7px]
          lg:text-[8px]
        "
                >
                  {currentModule.title}
                </div>
              </div>
            </div>
          )}
          {/* =======================================================
              DARK LEFT OVERLAY

              Only the left side needs to be darkened for text.
              The right side stays visible so the laptop is obvious.
              ======================================================= */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
              z-[2]
              bg-gradient-to-r
              from-[#05082B]
              via-[#05082B]/95
              via-[48%]
              to-transparent
            "
          />

          {/* Slight bottom blend */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-x-0
              bottom-0
              z-[2]
              h-24
              bg-gradient-to-t
              from-[#05082B]/70
              to-transparent
            "
          />

          {/* =======================================================
              HERO CONTENT
              ======================================================= */}
          <div className="relative z-10">
            <CourseHeroV2
              title={slug.replace(/-/g, " ").toUpperCase()}
              description={
                currentModule?.shortDescription ||
                "Become a Job Ready Developer"
              }
              imageURL={currentModule?.imageURL}
              duration={duration}
              projectsCount={totalProjects}
            />

            {/* =====================================================
                MODULE SLIDER
                ===================================================== */}
            <div className="relative z-20 mt-2 px-0 pb-3">
              <ModuleSlider
                modules={initialCourses}
                activeIndex={safeIndex}
                onChange={setActiveModule}
              />
            </div>
          </div>
        </section>

        {/* =========================================================
            COURSE DETAILS
            ========================================================= */}
        <section
          className="
            mt-0
            rounded-[20px]
            bg-gradient-to-br
            from-[#EAF0FF]
            to-[#F8FAFF]
            p-4
            shadow-2xl
            lg:rounded-[32px]
            lg:p-6
          "
        >
          <div
            className="
              mt-0
              grid
              gap-4
              lg:grid-cols-[280px_1fr_350px]
              lg:gap-4
            "
          >
            <aside className="hidden space-y-6 lg:block">
              <CourseSnapshot
                modulesCount={initialCourses.length}
                projectsCount={currentModule?.projects?.length || 0}
                duration={duration}
                highlights={currentModule?.highlights || []}
                careerOutcomes={currentModule?.careerOutcomes || []}
              />
            </aside>

            <main className="min-w-0">
              <SelectedModuleDetails
                module={currentModule}
                moduleIndex={safeIndex}
              />
            </main>

            <aside className="min-w-0 space-y-6">
              <ProjectsSection projects={currentModule?.projects || []} />

              {/* <CareerOutcomes careers={currentModule?.careerOutcomes || []} /> */}
            </aside>
          </div>
        </section>

        {/* Mobile CTA */}
        <div
          className="
            fixed
            bottom-0
            left-0
            right-0
            z-50
            border-t
            bg-white
            p-3
            shadow-[0_-8px_30px_rgba(0,0,0,0.12)]
            lg:hidden
          "
        >
          <button
            type="button"
            className="
              w-full
              rounded-xl
              bg-orange-500
              py-3
              font-semibold
              text-white
              shadow-md
            "
          >
            Download Full Syllabus
          </button>
        </div>
      </div>
    </div>
  );
}
