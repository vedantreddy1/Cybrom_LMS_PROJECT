// "use client";

// import { useEffect, useRef, useState } from "react";
// import { WobbleCard } from "../ui/wobble-card";
// import dynamic from "next/dynamic";
// import Image from "next/image";
// import { NumberTicker } from "../ui/number-ticker";
// // import { FlipWords } from "../ui/flip-words";

// import AnimatedMeter from "./MeterCircle";
// import axios from "axios";
// const FlipWords = dynamic(
//   () => import("../ui/flip-words").then((mod) => mod.FlipWords),
//   {
//     ssr: false,
//   },
// );
// // Lazy-loaded heavy components
// const Globe = dynamic(() => import("../ui/globe"), { ssr: false });
// const RollingGallery = dynamic(() => import("../RollingGallery"), {
//   ssr: false,
// });

// type IMAGE_TYPE = {
//   imageUrl: string;
//   title: string;
// };
// export default function Why_Cybrom() {
//   const sectionRef = useRef<HTMLDivElement>(null);

//   const [counter, setCounter] = useState(1);
//   const globeRef = useRef<HTMLDivElement>(null);
//   const [showGlobe, setShowGlobe] = useState(false);
//   const [mediaShown, setMediaShown] = useState<IMAGE_TYPE | null>(null); //if media shown AnimatedMeter hide

//   // Counter Animation
//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         const res = await axios.get("/api/partnerMedia");

//         const media = res.data.find((item: any) => item.category == "partners");
//         setMediaShown(media);
//       } catch (error) {
//         console.log(error);
//       }
//     };
//     loadData();

//     let interval: any;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             let current = 1;
//             setCounter(1);

//             interval = setInterval(() => {
//               current += 2; // Faster increase
//               setCounter(current);

//               if (current >= 50) clearInterval(interval);
//             }, 20); // Much faster animation
//           } else {
//             clearInterval(interval);
//           }
//         });
//       },
//       { threshold: 0.5 },
//     );

//     if (sectionRef.current) observer.observe(sectionRef.current);

//     return () => {
//       observer.disconnect();
//       clearInterval(interval);
//     };
//   }, []);
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setShowGlobe(true);
//           observer.disconnect(); // load once
//         }
//       },
//       {
//         threshold: 0.1,
//         rootMargin: "600px",
//       },
//     );

//     if (globeRef.current) {
//       observer.observe(globeRef.current);
//     }

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div className="bg-[linear-gradient(to_bottom,#141416,#0D0BAA)] p-2 md:p-16 lg:p-16">
//       <div className="w-full max-w-screen-xl mx-auto flex flex-col lg:flex-row gap-4">
//         {/* Left Side */}
//         <div className="flex flex-col w-full gap-4">
//           {/* Meter Section */}
//           {/* <AnimatedMeter /> */}
//           {mediaShown ? (
//             <Image
//               src={mediaShown.imageUrl}
//               alt={mediaShown.title}
//               width={800}
//               height={600}
//               className="w-full h-full object-cover rounded-2xl"
//             />
//           ) : (
//             <AnimatedMeter />
//           )}
//           {/* AI Pulse Section */}
//           <div className="w-full">
//             <WobbleCard containerClassName="bg-[#fff4d9] text-[#232323] rounded-2xl overflow-hidden">
//               <div className="flex flex-row w-full p-2 md:p-4 items-center gap-4">
//                 {/* Text */}
//                 <div className="w-full md:w-1/2 flex flex-col items-center md:items-start justify-center text-center md:text-left gap-2">
//                   <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
//                     AI-Powered
//                   </h2>
//                   <p className="text-base sm:text-xl md:text-xl font-semibold">
//                     Learning Intelligent
//                   </p>
//                   <p className="text-base sm:text-xl md:text-xl font-semibold">
//                     Smart LMS for Personalised Education
//                   </p>
//                 </div>

//                 {/* Image */}
//                 <div className="w-full md:w-1/2 flex items-center justify-center">
//                   <Image
//                     src="/images/WHY_CYBROM_1_st_section/ai.webp"
//                     alt="AI Pulse"
//                     width={400}
//                     height={400}
//                     className="object-contain w-[150px] sm:w-[180px] md:w-[250px] h-[150px] sm:h-[180px] md:h-[250px]"
//                   />
//                 </div>
//               </div>
//             </WobbleCard>
//           </div>
//         </div>

//         {/* Right Side */}
//         <div className="flex flex-col  w-full lg:w-[60%] gap-4">
//           <div className="flex flex-row md:flex-row w-full gap-4">
//             {/* Placement */}
//             <div className="w-full md:w-1/2 flex-grow">
//               <WobbleCard containerClassName="bg-[#e8ecf1] rounded-2xl overflow-hidden h-full text-[#232323]">
//                 <div className="flex w-full h-full p-4 items-center justify-between">
//                   <div className="flex flex-col justify-center text-center">
//                     <p className="text-2xl md:text-3xl font-bold">5 Year</p>
//                     <p className="text-2xl md:text-3xl font-semibold">
//                       Placement
//                     </p>
//                     <p className="text-2xl md:text-3xl font-medium">
//                       Assistance
//                     </p>
//                   </div>

//                   <Image
//                     src="/images/WHY_CYBROM_1_st_section/placement.webp"
//                     alt="Placement"
//                     width={120}
//                     height={120}
//                     className=""
//                   />
//                 </div>
//               </WobbleCard>
//             </div>

//             {/* Mentors */}
//             <div className="w-full md:w-1/2 flex-grow">
//               <WobbleCard containerClassName="bg-[#fff4d9] text-[#232323] rounded-2xl overflow-hidden h-full">
//                 <div className="flex w-full h-full p-4 items-center justify-between">
//                   <div className="flex justify-center items-center text-center">
//                     <div className="text-xl mx-auto font-normal leading-snug">
//                       <span>Experienced</span>
//                       <span className="block text-xl font-bold">
//                         <FlipWords
//                           words={["Mentors", "Faculties", "Professionals"]}
//                         />
//                       </span>
//                       <span>Mentors</span>
//                     </div>
//                   </div>

//                   <Image
//                     src="/images/WHY_CYBROM_1_st_section/mentor.webp"
//                     alt="Mentors"
//                     width={120}
//                     height={120}
//                     className="object-contain"
//                   />
//                 </div>
//               </WobbleCard>
//             </div>
//           </div>

//           {/* Gallery */}
//           {/* <WobbleCard containerClassName="w-full relative rounded-2xl flex items-center justify-center bg-[#a2e4ff]">
//             <div className="w-full bg-[#a2e4ff]">
//               <RollingGallery autoplay pauseOnHover />
//             </div>
//           </WobbleCard> */}
//           <WobbleCard
//             containerClassName="
//     group relative w-full overflow-hidden rounded-[28px]
//     border border-white/20
//     bg-gradient-to-br from-[#071b2f] via-[#063b59] to-[#0a789c]
//     shadow-[0_25px_80px_-25px_rgba(0,180,255,0.45)]
//   "
//           >
//             {/* Ambient glow */}
//             <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl transition-all duration-700 group-hover:bg-cyan-300/30" />

//             <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-blue-500/30 blur-3xl" />

//             {/* Subtle grid */}
//             <div
//               className="
//       pointer-events-none absolute inset-0 opacity-[0.08]
//       [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)]
//       [background-size:40px_40px]
//     "
//             />

//             <div className="relative z-10 flex min-h-[420px] w-full flex-col justify-between overflow-hidden px-5 py-8 sm:px-8 lg:px-10">
//               {/* Heading */}
//               <div className="relative z-20 max-w-xl">
//                 <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-cyan-100 backdrop-blur-md">
//                   <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" />
//                   LIFE AT CYBROM
//                 </div>

//                 <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
//                   More Than Just
//                   <span className="block bg-gradient-to-r from-cyan-200 via-white to-cyan-300 bg-clip-text text-transparent">
//                     Learning
//                   </span>
//                 </h2>

//                 {/* <p className="mt-3 max-w-md text-sm leading-6 text-white/65 sm:text-base">
//                   From hackathons and celebrations to tournaments and
//                   unforgettable campus moments — experience the community beyond
//                   the classroom.
//                 </p> */}
//               </div>

//               {/* Gallery stage */}
//               {/* <div className="relative mt-8 flex h-[230px] items-center justify-center sm:h-[260px] lg:h-[280px]"> */}
//               <div
//                 className="
//     relative
//     mt-6
//     flex
//     h-[220px]
//     w-full
//     items-center
//     justify-center
//     overflow-hidden
//     sm:h-[235px]
//     lg:h-[250px]
//   "
//               >
//                 {/* Floor glow */}
//                 <div className="absolute bottom-2 left-1/2 h-16 w-[65%] -translate-x-1/2 rounded-full bg-cyan-300/30 blur-3xl" />

//                 {/* Glass frame */}
//                 <div
//                   className="
//          absolute
// inset-x-3
// top-1/2
// h-[190px] -translate-y-1/2
//           rounded-[24px]
//           border border-white/15
//           bg-white/[0.04]
//           shadow-[inset_0_1px_0_rgba(255,255,255,.12)]
//           backdrop-blur-[2px]
//           sm:h-[235px]
//         "
//                 />

//                 <RollingGallery autoplay pauseOnHover />
//               </div>

//               {/* Bottom stats */}
//               <div className="relative z-20 mt-2 flex items-center justify-between border-t border-white/10 pt-4">
//                 <div>
//                   <p className="text-xs text-white/45">MEMORIES</p>
//                   <p className="mt-0.5 text-sm font-semibold text-white">
//                     Moments that matter
//                   </p>
//                 </div>

//                 <div className="flex -space-x-2">
//                   {[
//                     "/images/home_ring/Hackathon.webp",
//                     "/images/home_ring/Cricket_tournament.webp",
//                     "/images/home_ring/Holi_Celebration.webp",
//                   ].map((img, i) => (
//                     <div
//                       key={i}
//                       className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-[#07324b]"
//                     >
//                       <Image
//                         src={img}
//                         alt=""
//                         fill
//                         sizes="32px"
//                         className="object-cover"
//                       />
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </WobbleCard>

//           {/* Internship + Globe */}
//           <div className="flex rounded-2xl flex-col md:flex-row w-full h-full gap-4">
//             <div className="hidden md:block w-full md:w-1/2">
//               <WobbleCard className="overflow-hidden relative">
//                 <Image
//                   src="/images/WHY_CYBROM_1_st_section/Internship.webp"
//                   alt="Internship"
//                   width={1080}
//                   height={881}
//                   className="w-full h-full object-cover rounded-2xl"
//                 />
//               </WobbleCard>
//             </div>

//             <div className="w-full md:w-1/2">
//               <WobbleCard
//                 className="rounded-2xl overflow-hidden"
//                 containerClassName="
//       rounded-2xl !p-0 !m-0 bg-[#c7d6e1]
//       relative overflow-hidden flex flex-col
//       h-auto                  
//       md:h-[450px]           
//     "
//               >
//                 <div className="flex flex-row md:flex-col md:justify-start justify-center h-full text-[#232323] space-y-4">
//                   {/* TOP TEXT */}
//                   <div
//                     className="
//           px-4 py-4 md:py-6
//           flex flex-col  items-center justify-center text-center 
//           space-y-1 md:space-y-2
//         "
//                   >
//                     <p className="text-xl md:text-4xl text-black font-bold">
//                       <NumberTicker value={5000} />+
//                     </p>
//                     <p className="text-xs md:text-lg font-semibold">
//                       Placements Across
//                     </p>
//                     <p className="text-xl md:text-4xl  text-black font-bold">
//                       <NumberTicker value={300} />+
//                     </p>
//                     <p className="text-xs md:text-lg font-semibold">
//                       Companies worldwide.
//                     </p>
//                   </div>

//                   {/* GLOBE — Now directly below text */}
//                   <div
//                     className="
//           flex items-center justify-center
//           relative
//           h-[220px] 
//           md:min-h-[200px]
//         "
//                   >
//                     <Globe
//                       className="
//             w-[200px] h-[200px]
//             md:w-[280px] md:h-[280px]
//           "
//                     />
//                   </div>
//                   {/* <div
//                     ref={globeRef}
//                     className="
//     flex items-center justify-center
//     relative
//     h-[220px]
//     md:min-h-[200px]
//   "
//                   >
//                     {showGlobe ? (
//                       <Globe
//                         className="
//         w-[200px] h-[200px]
//         md:w-[280px] md:h-[280px]
//       "
//                       />
//                     ) : (
//                       <div
//                         className="
//         w-[200px] h-[200px]
//         md:w-[280px] md:h-[280px]
//       "
//                       />
//                     )}
//                   </div> */}
//                 </div>
//               </WobbleCard>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

import { useEffect, useRef, useState } from "react";
import { WobbleCard } from "../ui/wobble-card";
import dynamic from "next/dynamic";
import Image from "next/image";
import { NumberTicker } from "../ui/number-ticker";
// import { FlipWords } from "../ui/flip-words";

import AnimatedMeter from "./MeterCircle";
import axios from "axios";
const FlipWords = dynamic(
  () => import("../ui/flip-words").then((mod) => mod.FlipWords),
  {
    ssr: false,
  },
);
// Lazy-loaded heavy components
const Globe = dynamic(() => import("../ui/globe"), { ssr: false });
const RollingGallery = dynamic(() => import("../RollingGallery"), {
  ssr: false,
});

type IMAGE_TYPE = {
  imageUrl: string;
  title: string;
};
export default function Why_Cybrom() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const [counter, setCounter] = useState(1);
  const globeRef = useRef<HTMLDivElement>(null);
  const [showGlobe, setShowGlobe] = useState(false);
  const [mediaShown, setMediaShown] = useState<IMAGE_TYPE | null>(null); //if media shown AnimatedMeter hide

  // Counter Animation
  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await axios.get("/api/partnerMedia");

        const media = res.data.find((item: any) => item.category == "partners");
        setMediaShown(media);
      } catch (error) {
        console.log(error);
      }
    };
    loadData();

    let interval: any;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            let current = 1;
            setCounter(1);

            interval = setInterval(() => {
              current += 2; // Faster increase
              setCounter(current);

              if (current >= 50) clearInterval(interval);
            }, 20); // Much faster animation
          } else {
            clearInterval(interval);
          }
        });
      },
      { threshold: 0.5 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
  },[])
    return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#111218_0%,#0D0BAA_100%)] px-3 py-8 sm:px-5 sm:py-10 lg:px-8 lg:py-14">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,153,255,.12),transparent_30%),radial-gradient(circle_at_85%_60%,rgba(90,60,255,.14),transparent_35%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1380px] grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">

        {/* =========================================================
            LEFT: HERO + AI
        ========================================================== */}
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">

          {/* Hero */}
          <div className="relative h-[520px] overflow-hidden rounded-[28px] border border-white/15 bg-[#07144f] shadow-[0_25px_70px_-30px_rgba(0,0,0,.65)] sm:h-[500px] lg:h-[700px]">
            {mediaShown ? (
              <Image
                src={mediaShown.imageUrl}
                alt={mediaShown.title}
              width={800}
              height={600}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <AnimatedMeter />
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061044]/35 via-transparent to-white/5" />

            {/* Small label */}
            <div className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-xs font-semibold tracking-wide text-white/85 backdrop-blur-md sm:bottom-6 sm:left-6">
              JOB-READY • REAL PLACEMENTS • BRIGHT FUTURE
            </div>
          </div>

          {/* AI */}
          <WobbleCard
            containerClassName="h-[180px] overflow-hidden rounded-[28px] border border-[#eadbb9] bg-[#fff4d9] text-[#232323] lg:h-[220px]"
          >
            <div className="flex h-full w-full items-center justify-between gap-7 px-5 py-4 sm:px-7">
              <div className="min-w-0 flex-1">
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#8c6a28]">
                  Smart Learning
                </p>
                <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
                  AI-Powered
                </h2>
                <p className="mt-2 max-w-[390px] text-sm font-semibold leading-5 text-[#383838] sm:text-base">
                  Intelligent LMS for personalised education
                </p>
              </div>

              <div className="flex shrink-0 items-center justify-center">
                <Image
                  src="/images/WHY_CYBROM_1_st_section/ai.webp"
                  alt="AI Powered Learning"
                  width={190}
                  height={190}
                  className="h-[115px] w-[115px] object-contain sm:h-[145px] sm:w-[145px]"
                />
              </div>
            </div>
          </WobbleCard>
        </div>

        {/* =========================================================
            RIGHT: SUPPORT CARDS + LIFE + STATS
        ========================================================== */}
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">

          {/* Placement + Mentors */}
          <div className="grid h-[120px] grid-cols-2 gap-8">

            <WobbleCard
              containerClassName="h-full overflow-hidden rounded-[24px] border border-white/20 bg-[#e8ecf1] text-[#232323]"
            >
              <div className="flex h-full items-center justify-between gap-6 px-4 py-3">
                <div className="min-w-0 text-center">
                  <p className="text-xl font-bold leading-none sm:text-2xl">5 Year</p>
                  <p className="mt-1 text-lg font-semibold leading-none sm:text-xl">
                    Placement
                  </p>
                  <p className="mt-1 text-lg font-medium leading-none sm:text-xl">
                    Assistance
                  </p>
                </div>

                <Image
                  src="/images/WHY_CYBROM_1_st_section/placement.webp"
                  alt="Placement Assistance"
                  width={85}
                  height={85}
                  className="h-[65px] w-[65px] shrink-0 object-contain sm:h-[78px] sm:w-[78px]"
                />
              </div>
            </WobbleCard>

            <WobbleCard
              containerClassName="h-full overflow-hidden rounded-[24px] border border-white/20 bg-[#fff4d9] text-[#232323]"
            >
              <div className="flex h-full items-center justify-between gap-2 px-4 py-3">
                <div className="min-w-0 text-center">
                  <p className="text-sm leading-tight sm:text-base">
                    Experienced
                  </p>
                  <div className="mt-1 text-lg font-bold leading-tight sm:text-xl">
                    <FlipWords
                      words={["Mentors", "Faculties", "Professionals"]}
                    />
                  </div>
                </div>

                <Image
                  src="/images/WHY_CYBROM_1_st_section/mentor.webp"
                  alt="Experienced Mentors"
                  width={85}
                  height={85}
                  className="h-[65px] w-[65px] shrink-0 object-contain sm:h-[78px] sm:w-[78px]"
                />
              </div>
            </WobbleCard>
          </div>

          {/* Life at Cybrom */}
          <WobbleCard
            containerClassName="group relative h-[330px] w-full overflow-hidden rounded-[28px] border border-white/20 bg-gradient-to-br from-[#071b2f] via-[#063b59] to-[#0a789c] shadow-[0_25px_80px_-25px_rgba(0,180,255,0.40)]"
          >
            <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-blue-500/25 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:36px_36px]" />

            <div className="relative z-10 flex h-full flex-col px-5 py-5 sm:px-6">

              {/* <div className="flex items-start justify-between gap-4 ">
                <div>
                  <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-cyan-100 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" />
                    LIFE AT CYBROM
                  </div>

                  <h2 className="text-2xl font-bold  leading-[1.05] tracking-tight text-white sm:text-3xl">
                    More Than Just
                    <span className="block bg-gradient-to-r from-cyan-200 via-white to-cyan-300 bg-clip-text text-transparent">
                      Learning
                    </span>
                  </h2>
                </div>
              </div> */}
<div className="flex items-center justify-center text-center">
  <div>
    <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-cyan-100 backdrop-blur-md">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" />
      LIFE AT CYBROM
    </div>

    <h2 className="text-2xl font-bold leading-[1.05] tracking-tight text-white sm:text-3xl">
      More Than Just
      <span className="block bg-gradient-to-r from-cyan-200 via-white to-cyan-300 bg-clip-text text-transparent">
        Learning
      </span>
    </h2>
  </div>
</div>
              {/* <div className="relative mt-2 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[20px]"> */}
              <div className="relative mt-2 flex min-h-0 flex-1 items-center justify-center overflow-visible rounded-[20px]">
                <div className="pointer-events-none absolute bottom-1 left-1/2 h-10 w-[60%] -translate-x-1/2 rounded-full bg-cyan-300/25 blur-2xl" />

                <div className="pointer-events-none absolute inset-x-2 top-1/2 h-[165px] -translate-y-1/2 rounded-[20px] border border-white/15 bg-white/[0.035] shadow-[inset_0_1px_0_rgba(255,255,255,.10)]" />

                <div className="relative z-10 h-[195px] w-full">
                  <RollingGallery autoplay pauseOnHover />
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-3">
                <div>
                  <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-white/45">
                    MEMORIES
                  </p>
                  <p className="text-xs font-semibold text-white">
                    Moments that matter
                  </p>
                </div>

                <div className="flex -space-x-2">
                  {[
                    "/images/home_ring/Hackathon.webp",
                    "/images/home_ring/Cricket_tournament.webp",
                    "/images/home_ring/Holi_Celebration.webp",
                  ].map((img, i) => (
                    <div
                      key={i}
                      className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-[#07324b]"
                    >
                      <Image
                        src={img}
                        alt=""
                        fill
                        sizes="28px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </WobbleCard>

          {/* Internship + Stats */}
          {/* <div className="grid h-[285px] grid-cols-5 gap-4">

            <div className="col-span-2 overflow-hidden rounded-[24px]">
              <WobbleCard
                containerClassName="relative h-full overflow-hidden rounded-[24px] !p-0 !m-0"
              >
                <Image
                  src="/images/WHY_CYBROM_1_st_section/Internship.webp"
                  alt="Internship"
                  fill
                  sizes="(max-width: 1024px) 40vw, 22vw"
                  className="object-contain"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-4 pt-12">
                  <p className="text-sm font-bold text-white sm:text-base">
                    Industry Internship
                  </p>
                  <p className="text-[10px] text-white/80 sm:text-xs">
                    Real-world project experience
                  </p>
                </div>
              </WobbleCard>
            </div>

            <WobbleCard
              containerClassName="col-span-3 h-full overflow-hidden rounded-[24px] border border-white/20 bg-[#c7d6e1] text-[#232323]"
            >
              <div className="flex h-full flex-col items-center justify-between px-4 py-4 text-center">
                <div>
                  <p className="text-3xl font-bold leading-none text-black sm:text-4xl">
                    <NumberTicker value={5000} />+
                  </p>
                  <p className="mt-1 text-xs font-semibold sm:text-sm">
                    Placements Across
                  </p>

                  <div className="mx-auto my-2 h-px w-16 bg-black/15" />

                  <p className="text-3xl font-bold leading-none text-black sm:text-4xl">
                    <NumberTicker value={300} />+
                  </p>
                  <p className="mt-1 text-xs font-semibold sm:text-sm">
                    Companies Worldwide
                  </p>
                </div>

                <div className="relative -mb-10 flex h-[150px] w-full items-end justify-center sm:h-[165px]">
                  <Globe className="h-[175px] w-[175px] sm:h-[200px] sm:w-[200px]" />
                </div>
              </div>
            </WobbleCard>
          </div> */}
          {/* =========================================================
    INTERNSHIP + STATS
========================================================= */}
<div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">

  {/* ================= INTERNSHIP ================= */}
  <div
    className="
      relative h-[480px] overflow-hidden rounded-[28px]
      border border-white/15
      bg-[#eee8df]
      shadow-[0_20px_50px_-25px_rgba(0,0,0,.45)]
    "
  >
    <Image
      src="/images/WHY_CYBROM_1_st_section/Internship.webp"
      alt="Cybrom Internship"
      fill
      sizes="(max-width: 640px) 100vw, 50vw"
      className="w-full h-full object-cover"
      priority
    />
  </div>


  {/* ================= STATS + GLOBE ================= */}
{/* ================= STATS + FUTURISTIC GLOBE ================= */}
<div
  className="
    group relative h-[480px] overflow-hidden rounded-[28px]
    border border-white/30
    bg-gradient-to-br from-[#eef5f8] via-[#dce8ef] to-[#c7d8e2]
    text-[#161b22]
    shadow-[0_25px_70px_-25px_rgba(0,0,0,.45)]
  "
>
  {/* Ambient blue glow */}
  <div
    className="
      pointer-events-none absolute
      -bottom-28 left-1/2
      h-[300px] w-[300px]
      -translate-x-1/2
      rounded-full
      bg-cyan-400/30
      blur-[70px]
    "
  />

  {/* Secondary purple glow */}
  <div
    className="
      pointer-events-none absolute
      -bottom-20 right-[-70px]
      h-[180px] w-[180px]
      rounded-full
      bg-blue-500/20
      blur-[60px]
    "
  />

  {/* Stats */}
  <div className="relative z-30 flex flex-col items-center pt-7 text-center">

    <p className="text-[28px] font-black leading-none tracking-tight sm:text-[40px]">
      <NumberTicker value={5000} />+
    </p>

    <p className="mt-1 text-sm font-semibold text-black/75 sm:text-base">
      Placements Across
    </p>

    <div className="my-3 h-px w-14 bg-black/15" />

    <p className="text-[34px] font-black leading-none tracking-tight sm:text-[40px]">
      <NumberTicker value={300} />+
    </p>

    <p className="mt-1 text-sm font-semibold text-black/75 sm:text-base">
      Companies Worldwide
    </p>

  </div>


  {/* ================= GLOBE STAGE ================= */}
  <div
    className="
      absolute bottom-[-105px] left-1/2
      h-[270px] w-[270px]
      -translate-x-1/2
    "
  >

    {/* Outer ambient glow */}
    <div
      className="
        absolute inset-[25px]
        rounded-full
        bg-cyan-300/40
        blur-[35px]
        transition-all duration-700
        group-hover:bg-cyan-300/60
        group-hover:blur-[45px]
      "
    />

    {/* Orbit ring — back */}
    <div
      className="
        absolute left-1/2 top-1/5
        h-[245px] w-[95px]
        -translate-x-1/2 -translate-y-1/2
        rotate-[65deg]
        rounded-[50%]
        border border-cyan-500/40
        shadow-[0_0_18px_rgba(6,182,212,.25)]
      "
    />

    {/* Orbit ring — front */}
    <div
      className="
        absolute left-1/2 top-1/5
        h-[245px] w-[95px]
        -translate-x-1/2 -translate-y-1/2
        -rotate-[65deg]
        rounded-[50%]
        border border-blue-500/30
      "
    />

    {/* Horizontal orbit */}
    <div
      className="
        absolute left-1/2 top-1/5
        h-[280px] w-[260px]
        -translate-x-1/2 -translate-y-1/2
        rounded-[50%]
        border border-cyan-400/35
        shadow-[0_0_20px_rgba(6,182,212,.18)]
      "
    />

    {/* Orbiting dots */}
    {/* <span
      className="
        absolute left-[18px] top-[85px]
        h-2.5 w-2.5 rounded-full
        bg-cyan-400
        shadow-[0_0_14px_rgba(34,211,238,.95)]
      "
    /> */}
<div
  className="
    absolute left-1/2 top-1/5
    h-[280px] w-[260px]
    -translate-x-1/2 -translate-y-1/2
    animate-orbit
  "
>
  <span
    className="
      absolute left-1/2 top-[-5px]
      h-2.5 w-2.5
      -translate-x-1/2
      rounded-full
      bg-cyan-400
      shadow-[0_0_14px_rgba(34,211,238,.95)]
    "
  />
</div>

{/* Blue dot orbit */}

    <span
      className="
        absolute right-[20px] bottom-[75px]
        h-2 w-2 rounded-full
        bg-blue-500
        shadow-[0_0_14px_rgba(59,130,246,.95)]
      "
    />

    {/* Globe */}
    <div
      className="
        absolute left-1/2 top-1/5
        z-20
        -translate-x-1/2 -translate-y-1/2
        drop-shadow-[0_18px_25px_rgba(0,90,150,.35)]
        transition-transform duration-700
        group-hover:scale-[2.06]
      "
    >
      <Globe className="h-[215px] w-[215px] sm:h-[230px] sm:w-[230px]" />
    </div>

    {/* Glass highlight */}
    <div
      className="
        pointer-events-none absolute
        left-[62px] top-[62px]
        z-30
        h-[55px] w-[90px]
        rotate-[-25deg]
        rounded-full
        bg-white/25
        blur-xl
      "
    />

  </div>


  {/* Bottom label */}
  {/* <div
    className="
      absolute bottom-4 left-1/2 z-40
      -translate-x-1/2
      rounded-full
      border border-cyan-500/20
      bg-white/50
      px-4 py-1.5
      text-[10px] font-bold
      uppercase tracking-[0.18em]
      text-slate-700
      backdrop-blur-md
      whitespace-nowrap
    "
  >
    Global Placement Network
  </div> */}

</div>

</div>
        </div>
      </div>
    </section>
  );
}