"use client";

import { useEffect, useState, useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Program } from "@/types/program";
import { OrbitingCircles } from "../magicui/orbiting-circles";
import { ShineBorder } from "@/components/ui/shine-border"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "../ui/card"
import { IconCloud } from "@/components/ui/icon-cloud"
interface SubprogramViewerProps {
  slug: string;
}

type Tab = {
  title: string;
  value: string;
  bgColor?: string;
  description?: string;
  imageUrl?: string;
  buttonText?: string;
};

interface SubprogramItem {
  heading: string;
  content: string;
  imageUrl?: string;
  _id: string;
}

interface ProgramData {
  _id: string;
  slug: string;
  title: string;
  imageUrls: string[];
  subHeading?: string;
  items: SubprogramItem[];
}


export default function SubprogramViewer({ slug }: SubprogramViewerProps) {
  const [program, setProgram] = useState<Program | null>(null);
  const [tabs, setTabs] = useState<Tab[]>([]);
  const [activeTab, setActiveTab] = useState<Tab | null>(null);
  const [hovering, setHovering] = useState(false);
  const [loading, setLoading] = useState(true);

  // Define 4 static colors for the tabs
  const staticColors = ["#DB5616", "#1E90FF", "#32CD32", "#FFD700"]; // Static Colors

  // Fetch program for tabs
  useEffect(() => {
    if (!slug) return;

    async function fetchProgram() {
      try {
        const res = await fetch(`/api/programs/${slug}`);
        if (!res.ok) throw new Error("Failed to fetch program");
        const data: Program = await res.json();

        const newTabs: Tab[] = data.subprograms.map((sub, idx) => ({
          title: sub.title,
          value: sub.slug,
          bgColor: staticColors[idx % staticColors.length], // Apply static color cyclically
          description: sub.description,
          imageUrl: sub.imageUrl,
          buttonText: sub.buttonText,
        }));

        setProgram(data);
        setTabs(newTabs);
        setActiveTab(newTabs[0]);
      } catch (err) {
        console.error(err);
        setProgram(null);
      }
    }

    fetchProgram();
  }, [slug]);

  // Fetch all subprogram content once
  const [allContent, setAllContent] = useState<ProgramData[] | null>(null);
  useEffect(() => {
    const fetchAllContent = async () => {
      try {
        const res = await fetch(`/api/firstpage/course-overview`);
        if (!res.ok) throw new Error("Failed to fetch subprogram data");
        const data: ProgramData[] = await res.json();
        setAllContent(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllContent();
  }, []);

  // Filter content based on active tab
  const filteredContent = useMemo(() => {
    if (!allContent || !activeTab) return null;
    return allContent.find((p) => p.slug === activeTab.value) || null;
  }, [allContent, activeTab]);

  if (loading) {
    return (
      <div className="px-8 py-12">
        <div className="text-center mb-10">
          <Skeleton className="w-52 h-10 mx-auto mb-3" />
          <Skeleton className="w-96 h-6 mx-auto" />
        </div>
        <div className="flex flex-col gap-6">
          <Skeleton className="w-full h-14 rounded-lg" />
          <Skeleton className="w-full h-64 rounded-lg" />
        </div>
      </div>
    );
  }

  if (!program || !program.subprograms.length) return null;

  const moveTabToTop = (idx: number) => {
    const newTabs = [...tabs];
    const selected = newTabs.splice(idx, 1);
    newTabs.unshift(selected[0]);
    setTabs(newTabs);
    setActiveTab(newTabs[0]);
  };

  return (
   <div className="py-42 md:py-6  bg-[linear-gradient(to_bottom,#141416,#0D0BAA)]">
  {/* Header */}
  <div className="text-center mb-6 -mt-32 md:mt-0">
    <h2 className="text-2xl sm:text-3xl font-bold mb-2">
      <span className="text-[#DB5616]">Related</span>
      <span className="text-white"> Course</span>
    </h2>
    <div className="text-white text-[18px] font-['Montserrat'] tracking-wide">
      Unlock a High-Growth Career in the World of Digital Security
    </div>
  </div>

  {/* Tabs */}
  <div className="flex justify-center flex-wrap gap-3 mb-6">
    {tabs.map((tab) => {
      const isActive = activeTab?.value === tab.value;
      return (
        <div className="flex gap-2" key={tab.value}>
          <button
            onClick={() => setActiveTab(tab)}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            className={cn(
              "px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all duration-300",
              isActive
                ? "text-white transform -translate-y-1 shadow-md border-2 border-white"
                : "text-white hover:bg-gray-100 border-2 border-white"
            )}
            style={{
              backgroundColor: isActive ? tab.bgColor || "#DB5616" : "transparent",
            }}
          >
            {tab.title}
          </button>
        </div>
      );
    })}
  </div>

  {/* Content Stack */}
  <div className="relative w-full max-w-full md:max-w-[80%] mx-auto h-auto max-sm:h-[1000px] md:h-[550px]">
    {tabs.map((tab, idx) => {
      const isActive = activeTab?.value === tab.value;
      return (
        <motion.div
          key={tab.value}
          layoutId={tab.value}
          style={{
            scale: 1 - idx * 0.05,
            top: hovering ? idx * -20 + 12 : 0,
            left: 12,
            right: 12,
            bottom: 12,
            zIndex: tabs.length - idx,
            opacity: idx < 3 ? 1 - idx * 0.1 : 0,
            position: "absolute",
          }}
          animate={{
            y: isActive ? [0, 30, 0] : 0,
            rotateX: hovering ? 3 : 0,
            rotateY: hovering ? idx * 2 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Outer Card */}
          <div
            className="w-full h-full pt-12 rounded-3xl flex flex-col md:flex-row gap-4 items-start border"
            style={{
              backgroundColor: isActive ? tab.bgColor : activeTab?.bgColor,
            }}
          >
            {/* Inner Container */}
            <div className="w-full h-[1200px] md:h-full p-4 sm:p-8 border-x-2 border-b-2 border-white rounded-3xl flex flex-col gap-4 relative bg-gradient-to-br from-[#0c0a0a] via-[#050505] to-[#3b3b3b]">
              {/* Title */}
              <h1 className="w-full text-center  font-bold text-gray-200 my-4 text-lg sm:text-xl md:text-2xl lg:text-3xl">
                {filteredContent?.title}
              </h1>

              {/* Main Content */}
              <div className="flex flex-col md:flex-row gap-4 w-full ">
                {/* Desktop / Tablet Left Column: Items */}
                <div className="hidden sm:grid md:grid flex-[0.7] grid-cols-2 gap-4 w-full" style={{ height: "300px" }}>
                  {filteredContent?.items.map((item) => (
                    <div key={item._id} className="w-full max-w-[480px] sm:max-w-[400px] mx-auto" style={{ perspective: "1500px" }}>
                      <div className="group w-full h-full">
                        <div className="relative overflow-hidden rounded-2xl  p-[1px] bg-gradient-to-br from-[#111111] via-[#2b2b2b] to-[#ffffff40] shadow-[0_4px_20px_rgba(0,0,0,0.35)] backdrop-blur-md transition-transform duration-300 group-hover:scale-[1.03] h-full">
                          <div className="rounded-2xl bg-black/85 p-4 h-full flex flex-col justify-between text-white">
                            <ShineBorder shineColor={activeTab?.bgColor} borderWidth={3} />
                            <h3 className="text-center text-base sm:text-lg font-semibold">{item.heading}</h3>
                            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed overflow-auto">{item.content}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop / Tablet Right Column: Image */}
                <div className="hidden sm:flex md:flex flex-[0.3] flex-col justify-between items-center w-full" style={{ height: "300px" }}>
                  <AnimatePresence mode="wait">
                    {filteredContent?.imageUrls?.[0] && (
                      <motion.div
                        key={filteredContent.imageUrls[0]}
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 50, opacity: 0 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="group w-full max-w-[300px] sm:max-w-[350px] mx-auto relative overflow-hidden rounded-2xl p-[1px] bg-gradient-to-br transition-transform duration-300 group-hover:scale-[1.03] flex-1"
                      >
                        <ShineBorder shineColor={activeTab?.bgColor} borderWidth={3} />
                        <div className="rounded-2xl p-4 flex justify-center items-center h-full w-full">
                          <img
                            src={filteredContent.imageUrls[0]}
                            alt="animated image"
                            className="w-full h-full object-cover rounded-2xl"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Button */}
                  <div className="mt-2 w-full flex justify-center">
                    <button
                      className="px-5 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                      style={{
                        border: `2px solid ${activeTab?.bgColor || "#ffffff"}`,
                        color: activeTab?.bgColor || "#ffffff",
                        backgroundColor: "transparent",
                      }}
                    >
                      {activeTab?.buttonText || "Know More →"}
                    </button>
                  </div>
                </div>

                {/* Mobile Layout */}
                <div className="flex flex-col md:hidden gap-4 w-full">
                  {/* First 2 cards */}
                  <div className="grid grid-cols-1 gap-4 w-full">
                    {filteredContent?.items.slice(0, 2).map((item) => (
                      <div key={item._id} className="w-full max-w-[480px] sm:max-w-[400px] mx-auto" style={{ perspective: "1500px" }}>
                        <div className="group w-full h-full">
                          <div className="relative overflow-hidden rounded-2xl p-[1px] bg-gradient-to-br from-[#111111] via-[#2b2b2b] to-[#ffffff40] shadow-[0_4px_20px_rgba(0,0,0,0.35)] backdrop-blur-md transition-transform duration-300 group-hover:scale-[1.03] h-full">
                            <div className="rounded-2xl bg-black/85 p-4 h-full flex flex-col justify-between text-white">
                              <ShineBorder shineColor={activeTab?.bgColor} borderWidth={3} />
                              <h3 className="text-center text-lg sm:text-lg font-semibold mb-2">{item.heading}</h3>
                              <p className="text-base sm:text-sm text-gray-300 leading-relaxed overflow-auto">{item.content}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Centered Image */}
                  {filteredContent?.imageUrls?.[0] && (
                    <div className="flex justify-center my-2 w-full">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={filteredContent.imageUrls[0]}
                          initial={{ y: -50, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: 50, opacity: 0 }}
                          transition={{ duration: 0.5, ease: "easeInOut" }}
                          className="group w-full max-w-[200px] sm:max-w-[250px] mx-auto relative overflow-hidden rounded-2xl p-[1px] bg-gradient-to-br from-[#111111] via-[#2b2b2b] to-[#ffffff40] shadow-[0_4px_20px_rgba(0,0,0,0.35)] backdrop-blur-md transition-transform duration-300 group-hover:scale-[1.03]"
                          style={{ height: "180px" }}
                        >
                          <div className="rounded-2xl bg-black/85 p-4 flex justify-center items-center h-full w-full">
                            <ShineBorder shineColor={activeTab?.bgColor} borderWidth={3} />
                            <img
                              src={filteredContent.imageUrls[0]}
                              alt="animated image"
                              className="w-full h-full object-cover rounded-2xl"
                            />
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 w-full">
                    {filteredContent?.items.slice(2).map((item) => (
                      <div key={item._id} className="w-full max-w-[480px] sm:max-w-[400px] mx-auto" style={{ perspective: "1500px" }}>
                        <div className="group w-full h-full">
                          <div className="relative overflow-hidden rounded-2xl p-[1px] bg-gradient-to-br from-[#111111] via-[#2b2b2b] to-[#ffffff40] shadow-[0_4px_20px_rgba(0,0,0,0.35)] backdrop-blur-md transition-transform duration-300 group-hover:scale-[1.03] h-full">
                            <div className="rounded-2xl bg-black/85 p-4 h-full flex flex-col justify-between text-white">
                              <ShineBorder shineColor={activeTab?.bgColor} borderWidth={3} />
                              <h3 className="text-center text-lg sm:text-lg font-semibold mb-2">{item.heading}</h3>
                              <p className="text-base sm:text-sm text-gray-300 leading-relaxed overflow-auto">{item.content}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Mobile Button */}
                  <div className="mt-2 w-full flex justify-center">
                    <button
                      className="px-5 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                      style={{
                        border: `2px solid ${activeTab?.bgColor || "#ffffff"}`,
                        color: activeTab?.bgColor || "#ffffff",
                        backgroundColor: "transparent",
                      }}
                    >
                      {activeTab?.buttonText || "Know More →"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      );
    })}
  </div>
</div>

  );
}
