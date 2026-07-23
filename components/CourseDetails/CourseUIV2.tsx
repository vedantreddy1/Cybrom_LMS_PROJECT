"use client";
import { useMemo, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import TechnologyGrid from "../CourseDetailsV2/TechnologyGrid";
import MasterGrid from "../CourseDetailsV2/MasterGrid";
import CareerOutcomes from "../CourseDetailsV2/CareerOutcomes";
import SkillsSection from "../CourseDetailsV2/SkillsSection";
import HighlightsSection from "../CourseDetailsV2/HighlightsSection";
import ProjectsSection from "../CourseDetailsV2/ProjectSection";
import { CourseHeroV2 } from "../CourseDetailsV2/CourseHeroV2";
import ModuleSlider from "../CourseDetailsV2/ModuleSlider";
import CourseSnapshot from "../CourseDetailsV2/CourseSnapshot";
import CourseRoadmap from "../CourseDetailsV2/CourseRoadmap";
import TopicSection from "../CourseDetailsV2/TopicsSection";
import SelectedModuleDetails from "../CourseDetailsV2/SelectedModuleDetails";

type OverviewSection = { _id?: string; heading: string; description: string };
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
  overview?: { title: string; sections: OverviewSection[] };
  projectsAndCases?: { title: string; items: ProjectItem[] };
  duration?: any;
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

  imageBanner?: string;

  initialCourses?: CourseItem[];
}
export default function CourseUIV2({
  slug,
  urlslug,
  programSlug,
  subprogramsSlug,
  typeSlug,
  imageBanner,
  initialCourses = [],
}: CourseUIProps) {
  if (slug.toLowerCase() === "bca") {
    return null;
  }

  const allCourses = initialCourses;
  const [activeModule, setActiveModule] = useState(0);

  if (!allCourses.length) {
    return <div>No course modules found</div>;
  }

  const currentModule = allCourses[activeModule];
  const totalProjects = allCourses.reduce(
    (acc, course) => acc + (course.projects?.length || 0),
    0,
  );
  return (
    // <div className="w-full flex justify-center">
    <div
      className="
    min-h-screen
    w-full
    bg-gradient-to-b
    from-[#08142F]
    via-[#0D1B45]
    to-[#11235A]
    flex
    justify-center
  "
    >
      {/* <div className="w-full max-w-[1400px] mx-auto px-4"> */}
      {/* <div className="w-full max-w-[1400px] mx-auto px-4 py-10"> */}
      <div className="w-full max-w-[1400px] mx-auto px-4 py-10 pb-24">
        <CourseHeroV2
          title={slug.replace(/-/g, " ").toUpperCase()}
          description={
            currentModule?.shortDescription || "Become a Job Ready Developer"
          }
          imageURL={currentModule?.imageURL}
          imageBanner = {imageBanner}
          duration={`${currentModule?.duration?.value || 0} ${currentModule?.duration?.unit || ""}`}
          projectsCount={totalProjects}
        />
        {/* MODULE SLIDER */}
        <div
          className="

mt-2
"
        >
          <ModuleSlider
            modules={allCourses}
            activeIndex={activeModule}
            onChange={setActiveModule}
          />
        </div>
        {/* <CourseSnapshot
    shadow-2xl      modulesCount={allCourses.length}
          projectsCount={currentModule.projects?.length || 0}
          duration={`${currentModule.duration?.value || 0} ${currentModule.duration?.unit || ""}`}
        /> */}
        {/* <div
          className="
      bg-gray-300
    rounded-[32px]
    p-4
    mt-2
    
  "
        > */}
        {/* <div
          className="
bg-gradient-to-br
from-[#EAF0FF]
to-[#F8FAFF]
rounded-[32px]
p-4
mt-4
shadow-2xl
"
        > */}
        <div
          className="
bg-gradient-to-br
from-[#EAF0FF]
to-[#F8FAFF]
rounded-[20px]
lg:rounded-[32px]
p-4
lg:p-6
mt-4
shadow-2xl
gap-4
"
        >
          {/* <div className="mt-6 grid lg:grid-cols-[300px_1fr] gap-6"> */}
          {/* <div className="mt-2 grid lg:grid-cols-[280px_1fr_350px] gap-6"> */}
         <div
  className="
    mt-2
    grid
    gap-4
    lg:gap-6
    lg:grid-cols-[280px_1fr_350px]
  "
>
  {/* LEFT SIDEBAR */}
  <div className="hidden lg:block space-y-6">
    <CourseSnapshot
      modulesCount={allCourses.length}
      projectsCount={currentModule.projects?.length || 0}
      duration={`${currentModule.duration?.value || 0} ${currentModule.duration?.unit || ""}`}
    />

    <SkillsSection
      technologies={currentModule?.technologies || []}
    />
  </div>

  {/* CENTER CONTENT */}
  <div>
    <SelectedModuleDetails
      module={currentModule}
      moduleIndex={activeModule}
    />
  </div>

  {/* RIGHT SIDEBAR */}
  <div className=" lg:block space-y-6">
    <CareerOutcomes
      careers={currentModule?.careerOutcomes || []}
    />

    <HighlightsSection
      highlights={currentModule?.highlights || []}
    />

    {/* <MasterGrid
      title="Tools You'll Use"
      items={currentModule?.tools || []}
    /> */}
  </div>
</div>
</div>

    {/* <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-3 bg-white border-t"> */}
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-3 bg-white border-t shadow-lg">
      <button
        className="
          w-full
          rounded-xl
          bg-orange-500
          py-3
          font-semibold
          text-white
        "
      >
        Download Full Syllabus
      </button>
    </div>
  </div> 
  </div>
  );
}
