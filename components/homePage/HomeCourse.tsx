"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { CardHeader, CardTitle } from "@/components/ui/card";
// import { fetchPrograms } from "@/app/admin/programs/components/actions";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { CometCard } from "@/components/ui/comet-card";
import Image from "next/image";

export default function ProgramsCourseUI({ programs }: { programs: any[] }) {
  const router = useRouter();
  // const [data, setData] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<"degrees" | "certifications">(
    "degrees",
  );
  const [selectedProgramIndex, setSelectedProgramIndex] = useState<number>(0);

  // Embla carousel for program cards
  const [emblaRef, embla] = useEmblaCarousel({ containScroll: "trimSnaps" });

  // useEffect(() => {
  //   fetchPrograms().then((res) => setData(res));
  // }, []);

  const scrollPrev = useCallback(() => embla?.scrollPrev(), [embla]);
  const scrollNext = useCallback(() => embla?.scrollNext(), [embla]);

  const defaultProgramIndex = selectedProgramIndex ?? 0;

  let activePrograms: any[] = [];
  let activeItems: any[] = [];

  const filteredData = programs.filter((e) => e.slug !== "more"); //nav like codes

  if (programs.length) {
    activePrograms = [
      {
        title: "All",
        subprograms: programs.flatMap((p) => p.subprograms || []),
      },
      ...filteredData.map((p) => ({
        title: p.title,
        subprograms: p.subprograms || [],
        slug: p.slug,
      })),
    ];
    // activeItems = activePrograms[defaultProgramIndex]?.subprograms || [];
    activeItems = (
      activePrograms[defaultProgramIndex]?.subprograms || []
    ).filter((p: any) => p?.imageUrl && p?.slug);
  }

  // Category scroll container ref (optional)
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="mb-10 pb-4 bg-[linear-gradient(to_bottom,#141416,#0D0BAA)]">
      <div className="pb-8">
        {/* Heading */}
        <div className="w-full flex justify-center items-center">
          <div className="w-[90%] max-w-[573px] text-center pt-10 sm:pt-4">
            <span className="text-[#FE6D00] text-4xl sm:text-3xl font-semibold">
              Mentor-Led
            </span>
            <span className="text-white text-4xl sm:text-3xl font-semibold">
              {" "}
              Courses
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="w-full text-white flex mb-8 border-b border-gray-200 sm:mb-4">
          <div className="flex gap-4 sm:gap-2">
            <button
              onClick={() => {
                setActiveTab("degrees");
                setSelectedProgramIndex(0);
              }}
              className="relative px-6 sm:px-3 py-2 sm:py-1 text-lg sm:text-sm font-medium"
            >
              Certifications program
              {activeTab === "degrees" && (
                <span className="absolute left-0 bottom-0 w-full h-[2px] bg-white rounded-t-md" />
              )}
            </button>
          </div>
        </div>

        {/* Category Scroll - smooth & snap */}
        <div
          ref={scrollRef}
          className="overflow-x-auto whitespace-nowrap scroll-smooth py-1 px-2 sm:px-0 scroll-pl-2 snap-x snap-mandatory"
        >
          {activePrograms
            .filter((prog) => prog.slug !== "more")
            .map((prog, i) => (
              <div
                key={i}
                onClick={() => setSelectedProgramIndex(i)}
                className={`inline-block cursor-pointer min-w-[100px] sm:min-w-[150px] font-bold text-center rounded-md transition-all border-2 ml-2 snap-start ${
                  selectedProgramIndex === i
                    ? "border-[#165280] text-white bg-[#165280]"
                    : "border-gray-100 text-gray-900 bg-white"
                }`}
              >
                <CardHeader className="flex flex-col justify-center items-center p-0 py-1 sm:py-2">
                  <CardTitle className="text-center font-semibold text-xs sm:text-sm">
                    {prog.title}
                    {/* {prog} */}
                  </CardTitle>
                </CardHeader>
              </div>
            ))}
        </div>

        {/* Embla Carousel for program cards */}
        <div className="relative p-2 sm:p-0 mt-6">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4 sm:gap-6 px-4 md:px-6 lg:px-8">
              {activeItems.map((p, i) => (
                <div
                  key={i}
                  onClick={() => router.push(`/${p?.slug}`)}
                  className="flex-shrink-0  p-4  cursor-pointer transition-transform hover:scale-[1.02]"
                >
                  <CometCard>
                    <div className="flex w-[250px] sm:w-[300px] flex-col items-stretch rounded-2xl bg-[#1F2121] p-2 sm:p-3">
                      <div className="relative w-full aspect-square rounded-2xl overflow-hidden">
                        {p.imageUrl ? (
                          // <img
                          //   loading="lazy"
                          //   src={p.imageUrl}
                          //   alt={p.name || "Program Image"}
                          //   width={300}
                          //   height={300}
                          //   className="absolute inset-0 h-full w-full object-cover rounded-2xl"
                          // />

                          <Image
                            src={p.imageUrl}
                            alt={p.name || "Program Image"}
                            fill
                            sizes="300px"
                            className="object-cover rounded-2xl"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gray-300 animate-pulse rounded-2xl" />
                        )}
                      </div>
                      <div className="mt-1 sm:mt-2 px-2">
                        <p className="text-white text-[10px] sm:text-xs font-semibold">
                          Click for more info →
                        </p>
                      </div>
                    </div>
                  </CometCard>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Buttons */}
          {activeItems.length > 0 && (
            <div className="flex justify-center gap-4 sm:gap-2 mt-4">
              <button
                onClick={scrollPrev}
                className="w-12 sm:w-8 h-12 sm:h-8 flex items-center justify-center bg-[#165280] hover:bg-blue-700 text-white rounded-full shadow-lg"
              >
                <ChevronLeft className="h-6 sm:h-4 w-6 sm:w-4" />
              </button>
              <button
                onClick={scrollNext}
                className="w-12 sm:w-8 h-12 sm:h-8 flex items-center justify-center bg-[#165280] hover:bg-blue-700 text-white rounded-full shadow-lg"
              >
                <ChevronRight className="h-6 sm:h-4 w-6 sm:w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
