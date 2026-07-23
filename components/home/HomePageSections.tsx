// components/home/HomePageSections.tsx
import HomeheroPage from "@/app/admin/homepage/hero/ui/page";
// import OrbitServerPage from "@/app/admin/homepage/orbit/page";
const OrbitServerPage = dynamic(
  () => import("@/app/admin/homepage/orbit/page"),
  {
    loading: () => <div className="h-[500px]" />,
  },
);
import HorizontalCareer from "@/app/admin/homepage/careers/ui/page";
import RecognizedBy from "@/app/admin/firstPage/recognised/ui/page";
// import ProgramsCourseUI from "@/components/homePage/HomeCourse";
import ProgramsCourseServer from "@/components/homePage/ProgramsCourseServer";


import WhyUsUI from "@/app/admin/homepage/whyus/components/WhyusUI";
import WhyCybromWrapper from "@/components/main_section/WhyCybromWrapper";
import StudentMarqueePage from "@/app/admin/homepage/student-list/page";
import NewsServer from "@/components/homePage/NewsServer";
import Faq from "../Faq";
import { IProgram } from "@/models/Program";
import EditorialBlogs from "../blogs/EditorialBlogs";
import dynamic from "next/dynamic";

interface ProgramOverviewProps {
  program: IProgram;
  content: any;  // Expecting the fetched content as a prop
}
// export default function HomePageSections({program,content}:ProgramOverviewProps) {
export default function HomePageSections() {
  
  return (
    <>
      {/* {console.log("program", program)} */}
      <HomeheroPage />
      <OrbitServerPage />
      <HorizontalCareer />
      <RecognizedBy />
      {/* <ProgramsCourseUI programs={programs} /> */}
      <ProgramsCourseServer />
      <WhyUsUI />
      <WhyCybromWrapper />
      <StudentMarqueePage />
      <NewsServer />
      {<Faq slug={""} />}
      <EditorialBlogs homepage />
    </>
  );
}
