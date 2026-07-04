"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
// import Autoplay from "embla-carousel-autoplay";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { fetchPrograms } from "@/app/admin/programs/components/actions";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { CometCard } from "@/components/ui/comet-card";
export default function BlogCourse() {
  const router = useRouter();
  const [data, setData] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<"degrees" | "certifications">("degrees");
  const [selectedProgramIndex, setSelectedProgramIndex] = useState<number>(0);

  const [emblaRefItems, emblaItems] = useEmblaCarousel(
    // { loop: true, dragFree: true },
    // [Autoplay({ delay: 4000 })]
  );

  const scrollPrevItems = useCallback(() => emblaItems && emblaItems.scrollPrev(), [emblaItems]);
  const scrollNextItems = useCallback(() => emblaItems && emblaItems.scrollNext(), [emblaItems]);

  useEffect(() => {
    fetchPrograms().then((res) => setData(res));
  }, []);

  const defaultProgramIndex = selectedProgramIndex ?? 0;

  let activePrograms: any[] = [];
  let activeItems: any[] = [];

  if (data.length) {
    activePrograms = [
      { title: "All", subprograms: data.flatMap((p) => p.subprograms || []) },
      ...data.map((p) => ({
        title: p.title,
        subprograms: p.subprograms || [],
      })),
    ];

    const selectedProgram = activePrograms[defaultProgramIndex];
    activeItems = selectedProgram.subprograms || [];
  }
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // 🖱️ Handle Drag Scroll
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollRef.current?.offsetLeft || 0));
    setScrollLeft(scrollRef.current?.scrollLeft || 0);
  };

  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (scrollRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 1.5; // scroll speed
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  return (
    <section className=" pb-4 ">
      <div className="  pb-8">
        {/* Tabs */}
        <div className="w-full flex justify-center items-center">
          <div className="w-[573px] text-center pt-10">
            <h1 className="text-[#FE6D00] text-5xl font-semibold font-['Montserrat'] leading-[63.12px]">
              Expert-led courses
            </h1>

          </div>
        </div>
        <div className="w-full text-white flex mb-8 border-b border-gray-200">
          <div className="flex gap-4">
            {/* Certifications Tab */}
            {/* <button
                            onClick={() => {
                                setActiveTab("certifications");
                                setSelectedProgramIndex(0);
                            }}
                            className={`relative px-6 py-2 text-lg font-medium transition-all ${activeTab === "certifications"

                                }`}
                        >
                            Certifications
                          
                            {activeTab === "certifications" && (
                                <span className="absolute left-0 bottom-0 w-full h-[2px] bg-white rounded-t-md"></span>
                            )}
                        </button> */}

            {/* Degrees Tab */}
            <button
              onClick={() => {
                setActiveTab("degrees");
                setSelectedProgramIndex(0);
              }}
              className={`relative px-6 py-2 text-lg font-medium transition-all ${activeTab === "degrees"

                }`}
            >
              Certifications  program
              {/* Bottom active border */}
              {activeTab === "degrees" && (
                <span className="absolute left-0 bottom-0 w-full h-[2px] bg-white rounded-t-md"></span>
              )}
            </button>
          </div>
        </div>


        <div
          className="overflow-x-auto scrollbar-hide  cursor-grab active:cursor-grabbing select-none ml-2 "
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
        >
          <div className="flex gap-4 py-4 w-max">
            {data.length
              ? activePrograms.map((prog: any, i: number) => (
                <div
                  key={i}
                  onClick={() => setSelectedProgramIndex(i)}
                  className={`cursor-pointer  font-bold min-w-[200px] text-center rounded-md transition-all border-2 ${selectedProgramIndex === i
                    ? "border-[#165280] text-white bg-[#165280]"
                    : "border-gray-100 text-gray-900 bg-white  hover:border-[#165280]"
                    }`}
                >
                  {/* 🩵 Removed top & bottom padding */}
                  <CardHeader className="flex flex-col justify-center items-center p-0 py-1">
                    <CardTitle className="text-center font-semibold text-sm sm:text-base">
                      {prog.title}
                    </CardTitle>
                  </CardHeader>
                </div>
              ))
              : Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="min-w-[200px] h-15 rounded-xl bg-gray-200 animate-pulse"
                />
              ))}
          </div>
        </div>



        <div className="relative p-2 ">
          {/* Embla Carousel */}
          <div className="overflow-hidden scrollbar-hide p-12" ref={emblaRefItems}>
            <div className="flex gap-6  mx-auto">
              {data.length
                ? activeItems.map((p: any, i: number) => (
                  <div
                    key={i}
                    onClick={() => router.push(`/${p?.slug}`)}
                    className="flex-shrink-0 w-[90%] sm:w-[40%] lg:w-[20%] cursor-pointer transition-transform hover:scale-[1.02] "
                  >
                    {/* ✅ CometCard Style Wrapper */}
                    <CometCard>
                      <div className="flex w-full flex-col items-stretch rounded-2xl border-0 bg-[#1F2121] p-3">
                        {/* 🔶 Image Section */}
                        <div className="relative w-full aspect-[6/6] rounded-2xl overflow-hidden">
                          {p.imageUrl ? (
                            <img
                              loading="lazy"
                              src={p.imageUrl}
                              alt={p.name || "Program Image"}
                              className="absolute inset-0 h-full w-full object-cover  rounded-2xl"
                              style={{
                                boxShadow: "rgba(0, 0, 0, 0.05) 0px 5px 6px 0px",
                              }}
                            />
                          ) : (
                            <div className="absolute inset-0 bg-gray-300 animate-pulse rounded-2xl" />
                          )}
                        </div>

                        {/* 🔘 Label or Button Area */}
                        <div className="mt-3 px-2">
                          <p className="text-white text-xs font-semibold">
                            Click for more info →
                          </p>
                        </div>
                      </div>
                    </CometCard>
                  </div>
                ))
                : Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 w-[90%] sm:w-[45%] lg:w-[30%] h-[460px] rounded-3xl bg-gray-200 animate-pulse"
                  />
                ))}
            </div>
          </div>

          {/* 🧭 Bottom Buttons */}
          {data.length > 0 && (
            <div className="flex justify-center gap-4 mt-7">
              <button
                onClick={scrollPrevItems}
                className="w-12 h-12 flex items-center justify-center bg-[#165280] hover:bg-blue-700 text-white rounded-full shadow-lg"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                onClick={scrollNextItems}
                className="w-12 h-12 flex items-center justify-center bg-[#165280] hover:bg-blue-700 text-white rounded-full shadow-lg"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          )}
        </div>






      </div>
    </section>

  );
}
