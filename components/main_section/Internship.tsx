// 'use client';

// import React, { memo, useEffect, useState } from "react";
// import dynamic from "next/dynamic";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import { TextRevealCard } from "@/components/ui/text-reveal-card";

// const Marquee = dynamic(() => import("@/components/magicui/marquee").then(m => m.Marquee), { ssr: false });
// const SparklesCore = dynamic(() => import("@/components/ui/sparkles").then(m => m.SparklesCore), { ssr: false });

// type StudentPlacement = {
//   _id: string;
//   studentname: string;
//   companylogo: string;
// };

// function LearningIndustryUI() {
//   const [students, setStudents] = useState<StudentPlacement[]>([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
//         const res = await fetch(`${baseUrl}/api/studentplacementrecord`);
//         const json = await res.json();
//         setStudents(json?.data || []);
//       } catch (error) {
//         console.error("❌ Failed to load student logos", error);
//       }
//     };
//     fetchData();
//   }, []);

//   return (
// <div className="bg-black text-white md:h-[600px] h-auto flex flex-col items-center justify-center py-10 md:py-0">

//   <TextRevealCard
//     text="Real projects, real success"
//     revealText="Internship projects bridging industry gap"
//     className="bg-black border-none shadow-none text-center mx-auto border-b-4 border-blue-700"
//   />

//   <div className="w-full max-w-full h-10 -mt-14 relative">
//     <SparklesCore
//       background="transparent"
//       minSize={0.5}
//       maxSize={1.2}
//       particleDensity={400}
//       className="w-full h-full"
//       particleColor="#FFFFFF"
//     />
//     <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(250px_150px_at_top,transparent_20%,white)]" />
//   </div>

//   {/* MAIN CONTENT */}
//   <div className="flex flex-col md:flex-row justify-between w-full items-center md:h-[400px] h-auto gap-10 px-4">

//     {/* LEFT SIDE TEXT + MARQUEE */}
//     <div className="grid grid-cols-1 md:w-[60%] w-full text-center md:text-left">
//       <p className="text-base sm:text-lg md:text-2xl max-w-2xl mx-auto md:mx-0 px-2 leading-relaxed">
//         <span className="text-orange-400">Students</span> step into{" "}
//         <span className="text-blue-400">internships</span> right after course completion, working on live,{" "}
//         <span className="text-cyan-400">industry</span>-based projects that prepare them for{" "}
//         <span className="text-yellow-400">successful careers</span>.
//       </p>

//       <div className="flex gap-16 mt-8 flex-wrap justify-center md:justify-start w-full relative rounded-full">
//         <div className="pointer-events-none absolute left-0 top-0 h-full w-10 bg-gradient-to-r from-black via-black/70 to-transparent z-10" />

//         <Marquee className="gap-6 p-4 md:w-180 rounded-full">
//           {students?.map((stud) => (
//             <div key={stud._id} className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center shadow-md">
//               <Image src={stud.companylogo} alt={stud.studentname} width={40} height={40} loading="lazy" />
//             </div>
//           ))}
//         </Marquee>

//         <div className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-black via-black/70 to-transparent z-10" />
//       </div>
//     </div>

//     {/* RIGHT SIDE IMAGE */}
//     <div className="relative md:w-[50%] w-full flex justify-center items-start md:-mt-24 mt-4 z-20">
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         viewport={{ once: true }}
//         className="w-full h-full"
//       >
//         <Image
//           src="/images/Student_Img_box.png"
//           alt="Superstar Student"
//           width={1000}
//           height={1200}
//           loading="lazy"
//           className="rounded-lg w-full max-w-[350px] md:max-w-full h-auto object-cover"
//         />
//       </motion.div>
//     </div>

//   </div>
// </div>

//   );
// }

// export default memo(LearningIndustryUI);


"use client";

import React, { memo, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";

const Marquee = dynamic(
  () => import("@/components/magicui/marquee").then((m) => m.Marquee),
  { ssr: false },
);

type StudentPlacement = {
  _id: string;
  studentname: string;
  companylogo: string;
};

function LearningIndustryUI() {
  const [students, setStudents] = useState<StudentPlacement[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

        const res = await fetch(`${baseUrl}/api/studentplacementrecord`, {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error(`Request failed: ${res.status}`);
        }

        const json = await res.json();
        setStudents(Array.isArray(json?.data) ? json.data : []);
      } catch (error) {
        console.error("❌ Failed to load student logos", error);
      }
    };

    fetchData();
  }, []);

  const logoItems = students.filter((student) => student?.companylogo);

  return (
    <section className="relative overflow-hidden bg-[#070a12] text-white">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-blue-600/[0.08] blur-[140px]" />
        <div className="absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full bg-orange-500/[0.08] blur-[140px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 py-20 sm:px-8 lg:px-12 xl:py-28">
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-orange-400" />
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-white/45">
                Industry Experience
              </span>
            </div>

            <h2 className="max-w-4xl text-4xl font-black leading-[0.95] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              LEARN.
              <span className="text-white/25"> BUILD.</span>
              <br />
              <span className="text-orange-400">EXPERIENCE.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="max-w-sm md:text-right"
          >
            <p className="text-sm leading-6 text-white/45 sm:text-base">
              Training becomes more valuable when students get the chance to
              apply their skills to practical, industry-oriented work.
            </p>
          </motion.div>
        </div>

        {/* Main visual */}
        <div className="relative mt-10 lg:mt-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative mx-auto max-w-6xl"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d1220] shadow-[0_40px_120px_rgba(0,0,0,.45)]">
              {/* Image */}
              <Image
                src="/images/Student_Img_box.png"
                alt="Students gaining practical industry experience"
                width={1200}
                height={760}
                loading="lazy"
                className="h-[390px] w-full object-contain object-center sm:h-[500px] lg:h-[600px]"
              />

              {/* Cinematic overlays */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#070a12]/85 via-[#070a12]/15 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070a12]/80 via-transparent to-transparent" />

              {/* Image copy */}
              <div className="absolute inset-x-6 bottom-7 sm:inset-x-10 sm:bottom-10 lg:left-14 lg:right-auto lg:max-w-xl">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-orange-300">
                  From classroom to real work
                </p>

                <h3 className="text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                  Turn knowledge
                  <br />
                  into <span className="text-orange-400">proof.</span>
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-6 text-white/65 sm:text-base">
                  Work on practical projects, understand real workflows, and
                  build experience you can carry into your career.
                </p>
              </div>

              {/* Small visual marker */}
              <div className="absolute right-5 top-5 hidden rounded-full border border-white/15 bg-black/25 px-4 py-2 backdrop-blur-md sm:block">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
                  Real-world exposure
                </span>
              </div>
            </div>

            {/* Floating experience stat */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              viewport={{ once: true }}
              className="absolute -bottom-7 right-5 rounded-2xl border border-white/10 bg-white px text-slate-900 shadow-2xl sm:right-10"
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl font-black leading-none">
                  {logoItems.length}+
                </div>
                <div className="border-l border-slate-200 pl-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                    Industry
                  </p>
                  <p className="text-xs font-bold text-slate-700">
                    Experiences
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Experience pillars */}
        <div className="mt-20 border-y border-white/10">
          <div className="grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              {
                number: "01",
                label: "LIVE PROJECTS",
                title: "Build something real.",
                text: "Move beyond tutorials and apply your skills to practical project work.",
              },
              {
                number: "02",
                label: "INDUSTRY EXPOSURE",
                title: "Understand how work happens.",
                text: "Experience project thinking, collaboration, deadlines, and real-world workflows.",
              },
              {
                number: "03",
                label: "CAREER READY",
                title: "Have something to show.",
                text: "Turn practical work into stronger confidence, portfolio evidence, and career readiness.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="group px-1 py-8 sm:px-4 md:px-8 lg:py-10"
              >
                <div className="flex items-start justify-between gap-5">
                  <span className="text-sm font-bold text-orange-400">
                    {item.number}
                  </span>

                  <span className="text-[10px] font-bold tracking-[0.18em] text-white/25">
                    {item.label}
                  </span>
                </div>

                <h4 className="mt-8 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-orange-300 sm:text-2xl">
                  {item.title}
                </h4>

                <p className="mt-3 max-w-sm text-sm leading-6 text-white/40">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Industry logo ticker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          {/* <div className="mb-5 flex items-end justify-between gap-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-400">
                Student Industry Network
              </p>

              <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                Experience that connects learning to industry.
              </h3>
            </div>

            <span className="hidden text-xs text-white/25 sm:block">
              Hover to pause
            </span>
          </div>

          {logoItems.length > 0 ? (
            <div className="relative overflow-hidden border-y border-white/10 py-5">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#070a12] to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#070a12] to-transparent" />

              <Marquee pauseOnHover className="gap-5">
                {logoItems.map((student) => (
                  <div
                    key={student._id}
                    title={student.studentname}
                    className="flex h-16 w-28 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white px-4 transition-transform duration-300 hover:scale-105"
                  >
                    <Image
                      src={student.companylogo}
                      alt={student.studentname}
                      width={58}
                      height={42}
                      loading="lazy"
                      className="h-9 w-auto max-w-[68px] object-contain"
                    />
                  </div>
                ))}
              </Marquee>
            </div>
          ) : (
            <div className="border-y border-white/10 py-8 text-center text-sm text-white/25">
              Industry experiences will appear here.
            </div>
          )} */}
        </motion.div>
      </div>
    </section>
  );
}

export default memo(LearningIndustryUI);
