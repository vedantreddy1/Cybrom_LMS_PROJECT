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

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowGlobe(true);
          observer.disconnect(); // load once
        }
      },
      {
        threshold: 0.1,
        rootMargin: "600px",
      },
    );

    if (globeRef.current) {
      observer.observe(globeRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[linear-gradient(to_bottom,#141416,#0D0BAA)] p-2 md:p-16 lg:p-16">
      <div className="w-full max-w-screen-xl mx-auto flex flex-col lg:flex-row gap-4">
        {/* Left Side */}
        <div className="flex flex-col w-full gap-4">
          {/* Meter Section */}
          {/* <AnimatedMeter /> */}
          {mediaShown ? (
            <Image
              src={mediaShown.imageUrl}
              alt={mediaShown.title}
              width={800}
              height={600}
              className="w-full h-full object-cover rounded-2xl"
            />
          ) : (
            <AnimatedMeter />
          )}
          {/* AI Pulse Section */}
          <div className="w-full">
            <WobbleCard containerClassName="bg-[#fff4d9] text-[#232323] rounded-2xl overflow-hidden">
              <div className="flex flex-row w-full p-2 md:p-4 items-center gap-4">
                {/* Text */}
                <div className="w-full md:w-1/2 flex flex-col items-center md:items-start justify-center text-center md:text-left gap-2">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                    AI-Powered
                  </h2>
                  <p className="text-base sm:text-xl md:text-xl font-semibold">
                    Learning Intelligent
                  </p>
                  <p className="text-base sm:text-xl md:text-xl font-semibold">
                    Smart LMS for Personalised Education
                  </p>
                </div>

                {/* Image */}
                <div className="w-full md:w-1/2 flex items-center justify-center">
                  <Image
                    src="/images/WHY_CYBROM_1_st_section/ai.webp"
                    alt="AI Pulse"
                    width={400}
                    height={400}
                    className="object-contain w-[150px] sm:w-[180px] md:w-[250px] h-[150px] sm:h-[180px] md:h-[250px]"
                  />
                </div>
              </div>
            </WobbleCard>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex flex-col  w-full lg:w-[60%] gap-4">
          <div className="flex flex-row md:flex-row w-full gap-4">
            {/* Placement */}
            <div className="w-full md:w-1/2 flex-grow">
              <WobbleCard containerClassName="bg-[#e8ecf1] rounded-2xl overflow-hidden h-full text-[#232323]">
                <div className="flex w-full h-full p-4 items-center justify-between">
                  <div className="flex flex-col justify-center text-center">
                    <p className="text-2xl md:text-3xl font-bold">5 Year</p>
                    <p className="text-2xl md:text-3xl font-semibold">
                      Placement
                    </p>
                    <p className="text-2xl md:text-3xl font-medium">
                      Assistance
                    </p>
                  </div>

                  <Image
                    src="/images/WHY_CYBROM_1_st_section/placement.webp"
                    alt="Placement"
                    width={120}
                    height={120}
                    className=""
                  />
                </div>
              </WobbleCard>
            </div>

            {/* Mentors */}
            <div className="w-full md:w-1/2 flex-grow">
              <WobbleCard containerClassName="bg-[#fff4d9] text-[#232323] rounded-2xl overflow-hidden h-full">
                <div className="flex w-full h-full p-4 items-center justify-between">
                  <div className="flex justify-center items-center text-center">
                    <div className="text-xl mx-auto font-normal leading-snug">
                      <span>Experienced</span>
                      <span className="block text-xl font-bold">
                        <FlipWords
                          words={["Mentors", "Faculties", "Professionals"]}
                        />
                      </span>
                      <span>Mentors</span>
                    </div>
                  </div>

                  <Image
                    src="/images/WHY_CYBROM_1_st_section/mentor.webp"
                    alt="Mentors"
                    width={120}
                    height={120}
                    className="object-contain"
                  />
                </div>
              </WobbleCard>
            </div>
          </div>

          {/* Gallery */}
          <WobbleCard containerClassName="w-full relative rounded-2xl flex items-center justify-center bg-[#a2e4ff]">
            <div className="w-full bg-[#a2e4ff]">
              <RollingGallery autoplay pauseOnHover />
            </div>
          </WobbleCard>

          {/* Internship + Globe */}
          <div className="flex rounded-2xl flex-col md:flex-row w-full h-full gap-4">
            <div className="hidden md:block w-full md:w-1/2">
              <WobbleCard className="overflow-hidden relative">
                <Image
                  src="/images/WHY_CYBROM_1_st_section/Internship.webp"
                  alt="Internship"
                  width={1080}
                  height={881}
                  className="w-full h-full object-cover rounded-2xl"
                />
              </WobbleCard>
            </div>

            <div className="w-full md:w-1/2">
              <WobbleCard
                className="rounded-2xl overflow-hidden"
                containerClassName="
      rounded-2xl !p-0 !m-0 bg-[#c7d6e1]
      relative overflow-hidden flex flex-col
      h-auto                  
      md:h-[450px]           
    "
              >
                <div className="flex flex-row md:flex-col md:justify-start justify-center h-full text-[#232323] space-y-4">
                  {/* TOP TEXT */}
                  <div
                    className="
          px-4 py-4 md:py-6
          flex flex-col  items-center justify-center text-center 
          space-y-1 md:space-y-2
        "
                  >
                    <p className="text-xl md:text-4xl text-black font-bold">
                      <NumberTicker value={5000} />+
                    </p>
                    <p className="text-xs md:text-lg font-semibold">
                      Placements Across
                    </p>
                    <p className="text-xl md:text-4xl  text-black font-bold">
                      <NumberTicker value={300} />+
                    </p>
                    <p className="text-xs md:text-lg font-semibold">
                      Companies worldwide.
                    </p>
                  </div>

                  {/* GLOBE — Now directly below text */}
                  <div
                    className="
          flex items-center justify-center
          relative
          h-[220px] 
          md:min-h-[200px]
        "
                  >
                    <Globe
                      className="
            w-[200px] h-[200px]
            md:w-[280px] md:h-[280px]
          "
                    />
                  </div>
                  {/* <div
                    ref={globeRef}
                    className="
    flex items-center justify-center
    relative
    h-[220px]
    md:min-h-[200px]
  "
                  >
                    {showGlobe ? (
                      <Globe
                        className="
        w-[200px] h-[200px]
        md:w-[280px] md:h-[280px]
      "
                      />
                    ) : (
                      <div
                        className="
        w-[200px] h-[200px]
        md:w-[280px] md:h-[280px]
      "
                      />
                    )}
                  </div> */}
                </div>
              </WobbleCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
