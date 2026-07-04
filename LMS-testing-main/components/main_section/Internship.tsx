'use client';

import React, { memo, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { TextRevealCard } from "@/components/ui/text-reveal-card";

const Marquee = dynamic(() => import("@/components/magicui/marquee").then(m => m.Marquee), { ssr: false });
const SparklesCore = dynamic(() => import("@/components/ui/sparkles").then(m => m.SparklesCore), { ssr: false });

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
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
        const res = await fetch(`${baseUrl}/api/studentplacementrecord`);
        const json = await res.json();
        setStudents(json?.data || []);
      } catch (error) {
        console.error("❌ Failed to load student logos", error);
      }
    };
    fetchData();
  }, []);

  return (
<div className="bg-black text-white md:h-[600px] h-auto flex flex-col items-center justify-center py-10 md:py-0">

  <TextRevealCard
    text="Real projects, real success"
    revealText="Internship projects bridging industry gap"
    className="bg-black border-none shadow-none text-center mx-auto border-b-4 border-blue-700"
  />

  <div className="w-full max-w-full h-10 -mt-14 relative">
    <SparklesCore
      background="transparent"
      minSize={0.5}
      maxSize={1.2}
      particleDensity={400}
      className="w-full h-full"
      particleColor="#FFFFFF"
    />
    <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(250px_150px_at_top,transparent_20%,white)]" />
  </div>

  {/* MAIN CONTENT */}
  <div className="flex flex-col md:flex-row justify-between w-full items-center md:h-[400px] h-auto gap-10 px-4">

    {/* LEFT SIDE TEXT + MARQUEE */}
    <div className="grid grid-cols-1 md:w-[60%] w-full text-center md:text-left">
      <p className="text-base sm:text-lg md:text-2xl max-w-2xl mx-auto md:mx-0 px-2 leading-relaxed">
        <span className="text-orange-400">Students</span> step into{" "}
        <span className="text-blue-400">internships</span> right after course completion, working on live,{" "}
        <span className="text-cyan-400">industry</span>-based projects that prepare them for{" "}
        <span className="text-yellow-400">successful careers</span>.
      </p>

      <div className="flex gap-16 mt-8 flex-wrap justify-center md:justify-start w-full relative rounded-full">
        <div className="pointer-events-none absolute left-0 top-0 h-full w-10 bg-gradient-to-r from-black via-black/70 to-transparent z-10" />

        <Marquee className="gap-6 p-4 md:w-180 rounded-full">
          {students?.map((stud) => (
            <div key={stud._id} className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center shadow-md">
              <Image src={stud.companylogo} alt={stud.studentname} width={40} height={40} loading="lazy" />
            </div>
          ))}
        </Marquee>

        <div className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-black via-black/70 to-transparent z-10" />
      </div>
    </div>

    {/* RIGHT SIDE IMAGE */}
    <div className="relative md:w-[50%] w-full flex justify-center items-start md:-mt-24 mt-4 z-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="w-full h-full"
      >
        <Image
          src="/images/Student_Img_box.png"
          alt="Superstar Student"
          width={1000}
          height={1200}
          loading="lazy"
          className="rounded-lg w-full max-w-[350px] md:max-w-full h-auto object-cover"
        />
      </motion.div>
    </div>

  </div>
</div>

  );
}

export default memo(LearningIndustryUI);
