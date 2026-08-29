// components/program/TypeOverview.tsx
import AlumniData from "@/app/admin/firstPage/alumni/ui/page";
import Footer from "@/app/admin/firstPage/footer/page";
import Navbar from "@/components/ui/navbar";

// import Testimonial from "@/app/admin/firstPage/testimonial/ui/page";

// import { StudentPlacementsCarousel } from "@/components/AnimatedTestimonialsDemo";

import EduTabsCarousel from "@/app/admin/secondPage/projects/ui/EduTabsCarousel";






import CourseOverview from "../firstPage/course-overviews/courseoverview";
import USPDisplay from "../firstPage/usp/uspview";
import SmartDashboard from "@/app/admin/firstPage/smartdashboard/ui/page";
import CertificateCard from "@/app/admin/firstPage/certificates/ui/page";


import Faq from "../Faq";
import TestimonialUi from "../TestimonialUi";
import AdvantagePage from "@/components/thirdPage/AdvantagePage";

import AIProgramsUI from "@/app/admin/thirdPage/aiprograms/components/AIProgramsUI";

// import CourseTabs from "../CourseDetails/CourseUI";
import HeroSection from "../HeroSection";
// import VirtualTourClient from "@/components/firstPage/video-sections/VirtualTourClient";
import dynamic from "next/dynamic";
import HiringCompanies from "@/components/firstPage/hiring-companies/page";

import LearningIndustryUI from "@/components/main_section/Internship";
// import ClientComparisonPage from "@/app/admin/homepage/comparisons/ui/client";
import Why_Cybrom from "@/components/main_section/whycybrom";
import { TimelineDemo } from "@/components/TimelineDemo";
// import EditorialBlogs from "../blogs/EditorialBlogs";
import CourseUIServer from "../CourseDetails/CourseUiServer";
import FooterWrapper from "@/app/admin/firstPage/footer/footer-wrapper";

const VirtualTourClient = dynamic(
  () => import("@/components/firstPage/video-sections/VirtualTourClient"),
  // { ssr: false },
);

const StudentPlacementsCarousel = dynamic(
  () =>
    import("@/components/AnimatedTestimonialsDemo").then(
      (mod) => mod.StudentPlacementsCarousel,
    ),
  // {
  //   ssr: false,
  // },
);
// const CourseTabs = dynamic(() => import("../CourseDetails/CourseUI"), {
//   ssr: false,
// });
const ClientComparisonPage = dynamic(
  () => import("@/app/admin/homepage/comparisons/ui/client"),
  // {
  //   ssr: false,
  // },
);

const EditorialBlogs = dynamic(
  () => import("../blogs/EditorialBlogs")
);
// interface TypeOverviewProps {
//   type: {
//     title: string;
//     description?: string;
//     slug: string;
//     urlslug: string;
//   };

//   context?: {
//     programSlug: string;
//     subprogramsSlug: string;
//     typeSlug: string;
//   };
// }
interface ShortTermProgramOverviewProps {
  shorttermprogram: {
    title: string;
    description?: string;
    slug: string;
  
    urlslug: string;
  };

  context?: {
    programSlug: string;
    subprogramsSlug: string;
    shorttermSlug: string;
  };
}
export default function ShortTermProgramOverview({
  shorttermprogram,
  context,
}: ShortTermProgramOverviewProps) {
  console.log("TYPE CONTEXT", context);
  let type = shorttermprogram;
  const isBCA = type.slug === "bca";
  console.log("TYPE CONTEXT", context);
  return (
    <>
      <Navbar />
      <main className="pt-[100px] md:pt-[120px]">
        <HeroSection
          title={type.title}
          description={type.description}
          slug={type.slug}
        />
        <TestimonialUi />
        <AlumniData />
        <CourseOverview slug={type.slug} />
        <HiringCompanies slug={type.slug} />
        <VirtualTourClient />
        {/* <CourseTabs slug={type.urlslug} /> */}
        {/* {!isBCA && <CourseTabs urlslug={type.slug} slug={type.urlslug} />} */}
        <CourseUIServer
          urlslug={type.urlslug}
          slug={type.slug}
          programSlug={context?.programSlug}
          subprogramsSlug={context?.subprogramsSlug}
          shorttermSlug={context?.shorttermSlug}
        />
        <EduTabsCarousel slug={type.slug} />
        <LearningIndustryUI />
        <TimelineDemo />
        <SmartDashboard />
        <Why_Cybrom />
        <ClientComparisonPage />
        <CertificateCard />
        <StudentPlacementsCarousel />
        <Faq slug={type.slug} />
        <EditorialBlogs
          programSlug={context?.programSlug}
          subprogramSlug={context?.subprogramsSlug}
          //   typeSlug={context?.typeSlug}
        />

        <FooterWrapper />
      </main>
    </>
  );
}
{/* <RotatingCircleCarousel
  images={[
    
  ]}

  
  radius={550}
  imgSize={80}
  speed={20}
  contentWidth={1000}
/> */}