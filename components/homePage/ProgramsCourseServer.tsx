// import { fetchPrograms } from "@/app/admin/programs/components/actions";
// import ProgramsCourseUI from "./HomeCourse";

// export default async function ProgramsCourseServer() {
//   const programs = await fetchPrograms();

//   return <ProgramsCourseUI programs={programs} />;
// }
import ProgramsCourseUI from "./HomeCourse";
import { getPrograms } from "@/lib/getPrograms";

export default async function ProgramsCourseServer() {
  const programs = await getPrograms();
  

  return <ProgramsCourseUI programs={programs} />;
}