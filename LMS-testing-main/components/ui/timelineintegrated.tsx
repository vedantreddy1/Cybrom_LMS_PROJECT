"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TimelineEntry {
  title: React.ReactNode;
  id: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const leftContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lineHeight, setLineHeight] = useState(0);

  const topMargin = 32;   // space from top
  const bottomMargin = 32; // space from bottom

  // Detect active section on RIGHT panel scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setActiveIndex(index);
          }
        });
      },
      { threshold: 0.5 }
    );

    sectionRefs.current.forEach((sec) => sec && observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  // Update line height dynamically
  useEffect(() => {
    if (!leftContainerRef.current) return;

    const containerHeight = leftContainerRef.current.offsetHeight;
    const totalDots = data.length;

    // Position of the active dot from top of container
    const availableHeight = containerHeight - topMargin - bottomMargin;
    const perDotHeight = totalDots > 1 ? availableHeight / (totalDots - 1) : 0;
    const newHeight = topMargin + perDotHeight * activeIndex;

    setLineHeight(newHeight);
  }, [activeIndex, data.length]);

  return (
    <div className="flex justify-center py-8 bg-black">
      <div className="flex gap-12 w-full max-w-6xl">
        {/* LEFT TIMELINE FIXED */}
        <div
          className="w-1/3 sticky top-24 h-[500px] relative"
          ref={leftContainerRef}
        >
          {/* Grey Line */}
          <div
            className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-[3px] bg-neutral-200 rounded-full"
            style={{ top: topMargin, bottom: bottomMargin }}
          />

          {/* Animated Purple Line */}
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: lineHeight }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="absolute left-1/2 transform -translate-x-1/2 w-[3px] bg-purple-500 rounded-full"
            style={{ top: topMargin }}
          />

          {/* Dots + Titles */}
          <div className="absolute top-0 left-0 w-full h-full">
            {data.map((item, idx) => {
              const containerHeight = leftContainerRef.current?.offsetHeight || 0;
              const availableHeight = containerHeight - topMargin - bottomMargin;
              const perDotHeight = data.length > 1 ? availableHeight / (data.length - 1) : 0;
              const dotTop = topMargin + perDotHeight * idx;

              return (
                <div key={item.id} className="absolute w-full" style={{ top: dotTop }}>
                  {/* Dot */}
                  <motion.div
                    animate={{
                      scale: activeIndex === idx ? 1.3 : 1,
                      backgroundColor: activeIndex >= idx ? "#6C47FF" : "#ccc",
                    }}
                    className="h-4 w-4 rounded-full absolute left-1/2 transform -translate-x-1/2"
                  />
                  {/* Title */}
                  <h3
                    className={`absolute left-1/2 transform translate-x-8 -translate-y-1/2 text-lg font-semibold transition ${
                      activeIndex === idx ? "text-purple-600" : "text-neutral-500"
                    }`}
                  >
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT CONTENT SCROLLABLE */}
        <div className="w-2/3 h-[500px] overflow-y-scroll scrollbar-hide pr-4">
          {data.map((item, idx) => (
            <div
              key={item.id}
              data-index={idx}
              ref={(el: HTMLDivElement | null) => {
                sectionRefs.current[idx] = el;
              }}
              className="min-h-[500px] mb-10 pb-10 border-b"
            >
              {item.content}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
