// import HomePageSections from "@/components/home/HomePageSections";
// import ProgramOverview from "@/components/program/ProgramOverview";
// import ShortTermProgramOverview from "@/components/program/ShortTermProgramOverview";
// import SubprogramOverview from "@/components/program/SubprogramOverview";
// import TypeOverview from "@/components/program/TypeOverview";

// interface RenderProps {
//   type: string;
//   data: any;
//   content?: any;
//   context?: any;
// }

// export default function RenderProgram({
//   type,
//   data,
//   content,
//   context,
// }: RenderProps) {
//   // if (type === "undefined") return <HomePageSections program={data} content={content} />;
//   // console.log("type =", type);
//   // console.log("data =", data);
//   <pre>{JSON.stringify({ type, data }, null, 2)}</pre>;
//   if (type === "program")
//     return <ProgramOverview program={data} content={content} />;
//   if (type === "subprogram") return <SubprogramOverview subprogram={data} />;
//   if (type === "type") return <TypeOverview type={data} context={context} />;
//   if (type === "shortterm")
//     return (
//       <ShortTermProgramOverview shorttermprogram={data} context={context} />
//     );
//   return null;
// }

import ProgramOverview from "@/components/program/ProgramOverview";
import ShortTermProgramOverview from "@/components/program/ShortTermProgramOverview";
import SubprogramOverview from "@/components/program/SubprogramOverview";
import TypeOverview from "@/components/program/TypeOverview";

interface RenderProps {
  type: string;
  data: any;
  content?: any;
  context?: any;
}

export default function RenderProgram({
  type,
  data,
  content,
  context,
}: RenderProps) {
  if (type === "program") {
    return <ProgramOverview program={data} content={content} />;
  }

  if (type === "subprogram") {
    return <SubprogramOverview subprogram={data} />;
  }

  if (type === "type") {
    return <TypeOverview type={data} context={context} />;
  }

  if (type === "shortterm") {
    return (
      <ShortTermProgramOverview shorttermprogram={data} context={context} />
    );
  }

  return null;
}