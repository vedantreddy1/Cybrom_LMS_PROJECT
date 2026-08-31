// components/program/ProgramOverview.tsx


import { IProgram } from "@/models/Program";
import Footer from "@/app/admin/firstPage/footer/page";

import Navbar from "@/components/ui/navbar";
import HeroPage from "@/components/firstPage/herosection";

import { TimelineDemo } from "@/components/TimelineDemo";

import { StudentPlacementsCarousel } from "@/components/AnimatedTestimonialsDemo";

import HiringCompanies from "@/components/firstPage/hiring-companies/page";


import SmartDashboard from "@/app/admin/firstPage/smartdashboard/ui/page";
import CertificateCard from "@/app/admin/firstPage/certificates/ui/page";


import SubprogramViewer from "../firstPage/course-related";
import Faq from "../Faq";
import TestimonialUi from "../TestimonialUi";
import RecognizedBy from "@/app/admin/firstPage/recognised/ui/page";
import EditorialBlogs from "../blogs/EditorialBlogs";
import FooterWrapper from "@/app/admin/firstPage/footer/footer-wrapper";


interface ProgramOverviewProps {
  program: IProgram;
  content: any;  // Expecting the fetched content as a prop
}

export default function ProgramOverview({ program, content }: ProgramOverviewProps) {
  // No need to fetch the content here; it's passed as a prop
 console.log("TYPE CONTEXT", program);
  return (
    <section>
      <Navbar />
      <main className="pt-[100px] md:pt-[120px]">
        {content ? (
          <HeroPage homepageContent={content} slug={program.slug} />
        ) : (
          <section className="px-6 py-16 text-center">
            <h1 className="text-3xl font-bold">{program.title}</h1>
            <p className="mt-4 text-gray-600">{program.description}</p>
          </section>
        )}
        <TestimonialUi />
        <RecognizedBy />
        <HiringCompanies slug={program.slug} />
        <SubprogramViewer slug={program.slug} />
        <TimelineDemo />
        <StudentPlacementsCarousel />
        {/* <SmartDashboard /> */}
        <CertificateCard />

        <Faq slug={program.slug} />
        <EditorialBlogs programSlug={program.slug} />
        
        <FooterWrapper />
      </main>
    </section>
  );
}
