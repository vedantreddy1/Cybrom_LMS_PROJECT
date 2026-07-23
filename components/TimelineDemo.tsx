"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Timeline } from "@/components/ui/timeline";

// 🧩 Types
interface TimelineItem {
  sectionName: string;
  colorCode: string;
  uniqKey: string;
  items: {
    title: string;
    description: string;
    images: string[];
    bgColor?: string; // Optional per-card color
  }[];
}

interface TimelineEntry {
  title: string;
  Uniqkey: string;
  content: React.ReactNode;
}


// 🧱 Main Component
export function TimelineDemo() {
  const [data, setData] = useState<TimelineEntry[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/firstpage/benefits");
        if (!res.ok) throw new Error("Failed to fetch timeline data");

        const benefits = await res.json();

        const timelines: TimelineItem[] = benefits?.flatMap((doc: any) =>
          doc?.sections?.map((section: any) => ({
            sectionName: section.sectionName,
            colorCode: section.colorCode || "#000000",
            uniqKey: section._id,
            items: section.items.map((item: any) => ({
              title: item.title,
              description: item.description,
              images: item.images || [],
              bgColor: item.bgColor || "#ffffff", // per-card color optional
            })),
          }))
        );

        const formatted: TimelineEntry[] = timelines.map((section, index) => ({
          title: section.sectionName,
          Uniqkey: section.uniqKey,
          content: (
            <AnimatedSection
              index={index}
              items={section.items}
              colorCode={section.colorCode}
            />
          ),
        }));

        setData(formatted);
      } catch (error) {
        console.error("Failed to fetch timeline data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="relative w-full overflow-hidden">
      <Timeline data={data} />
    </div>
  );
}

// ✨ Section Animation Wrapper
function AnimatedSection({
  index,
  items,
  colorCode,
}: {
  index: number;
  items: { title: string; description: string; images: string[]; bgColor?: string }[];
  colorCode: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
      className="space-y-6 md:overflow-hidden overflow-visible"
    >
      <DynamicCardLayout index={index} items={items} colorCode={colorCode} />
    </motion.div>
  );
}

// 🧠 Smart Responsive Card Layout
function DynamicCardLayout({
  index,
  items,
  colorCode,
}: {
  index: number;
  items: { title: string; description: string; images: string[]; bgColor?: string }[];
  colorCode: string;
}) {
  const count = items.length;

  return (
 <div className="flex flex-wrap gap-2 w-full justify-center">
  {items.map((item, i) => {
    let mobileWidth = "w-[95%]"; // default mobile width
    let desktopWidth = "md:w-full"; // default desktop width

    // 🧩 5-card layout logic
    if (count === 1) {
   
      desktopWidth = "md:w-[96%]";
    } else if (count === 2) {
 
      desktopWidth = "md:w-[47%]";
    } else if (count === 3) {
  
      desktopWidth = "md:w-[31%]";
    } else if (count === 4) {
     
      desktopWidth = "md:w-[47%]";
    } else if (count === 5) {
      if (i < 3) {
     
        desktopWidth = "md:w-[31%]";
      } else if (i === 3) {
     
        desktopWidth = "md:w-[39%]";
      } else if (i === 4) {
      
        desktopWidth = "md:w-[55%]";
      }
    } else if (count >= 6) {
     
      desktopWidth = "md:w-[31%]";
    }

     if (count === 1) mobileWidth = "w-[95%]";
        else if (count === 2) mobileWidth = "w-[48%]";
        else if (count === 3) {
          if (i < 2) mobileWidth = "w-[48%]"; // first row: 2 cards
          else mobileWidth = "w-[50%]";        // second row: 1 card
        } else if (count === 5) {
          if (i < 2) mobileWidth = "w-[48%]";       // first row: 2 cards
          else if (i < 4) mobileWidth = "w-[48%]";  // second row: 2 cards
          else mobileWidth = "w-[98%]";             // third row: 1 card
        } else if (count >= 4) {
          mobileWidth = "w-[48%]";
        }

    return (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: i * 0.1 }}
        viewport={{ once: true }}
        className={`flex-shrink-0 ${mobileWidth} ${desktopWidth}`}
      >
        <Card item={item} index={index} colorCode={colorCode} />
      </motion.div>
    );
  })}
</div>


  );
}

function Card({
  item,
  index,
  colorCode,
}: {
  item: { title: string; description: string; images: string[]; bgColor?: string };
  index: number;
  colorCode: string;
}) {
  return (
    <>
      {/* Desktop Card */}
      <div className="hidden md:block">
        <DesktopCard item={item} index={index} colorCode={colorCode} />
      </div>

      {/* Mobile Card */}
      <div className="block md:hidden">
        <MobileCard item={item} index={index} colorCode={colorCode} />
      </div>
    </>
  );
}

// Desktop version
function DesktopCard({
  item,
  index,
  colorCode,
}: {
  item: { title: string; description: string; images: string[]; bgColor?: string };
  index: number;
  colorCode: string;
}) {
  const hasImage = !!item.images?.[0];
  const hasText = !!item.title || !!item.description;
  const imageSrc = item.images?.[0] || "";
  const bgColor = item.bgColor || "#ffffff";

  const imageFirst = !(index === 1);

  const getRoundedClass = (isTop: boolean) => (isTop ? "rounded-b-xl" : "rounded-t-xl");
  const borderClass = index === 0 ? "border-black" : "";

  return (
    <div
      className={`flex flex-col border ${borderClass} rounded-xl overflow-hidden transition-all duration-300`}
      style={{ backgroundColor: bgColor, color: colorCode, height: "275px" }}
    >
      {imageFirst && hasImage && (
        <div className={`w-full ${hasText ? "h-[65%]" : "h-full"} overflow-hidden`}>
          <div className="w-full h-full aspect-[16/9]">
            <img
              src={imageSrc}
              alt={item.title || "Image"}
              className={`w-full h-full object-cover transition-transform duration-300 hover:scale-[1.05] ${getRoundedClass(
                true
              )}`}
            />
          </div>
        </div>
      )}

      {hasText && (
        <div className={`flex flex-col px-3 py-2 ${hasImage ? "h-[35%]" : "h-full"}`}>
          {item.title && <h4 className="text-base font-semibold mb-1 line-clamp-1">{item.title}</h4>}
          {item.description && <p className="text-[12px] opacity-90 line-clamp-3">{item.description}</p>}
        </div>
      )}

      {!imageFirst && hasImage && (
        <div className={`w-full ${hasText ? "h-[65%]" : "h-full"} overflow-hidden`}>
          <div className="w-full h-full aspect-[16/9]">
            <img
              src={imageSrc}
              alt={item.title || "Image"}
              className={`w-full h-full object-cover transition-transform duration-300 hover:scale-[1.05] ${getRoundedClass(
                false
              )}`}
            />
          </div>
        </div>
      )}
    </div>
  );
}

// Mobile version
function MobileCard({
  item,
  index,
  colorCode,
}: {
  item: { title: string; description: string; images: string[]; bgColor?: string };
  index: number;
  colorCode: string;
}) {
  const hasImage = !!item.images?.[0];
  const hasText = !!item.title || !!item.description;
  const imageSrc = item.images?.[0] || "";
  const bgColor = item.bgColor || "#ffffff";

  const imageFirst = !(index === 1);

  const getRoundedClass = (isTop: boolean) => (isTop ? "rounded-b-md" : "rounded-t-md");
  const borderClass = index === 0 ? "border-black" : "";

  return (
    <div
      className={`flex flex-col border ${borderClass} rounded-md overflow-hidden transition-all duration-300`}
      style={{ backgroundColor: bgColor, color: colorCode, height: "180px" }} // smaller height for mobile
    >
      {imageFirst && hasImage && (
        <div className={`w-full ${hasText ? "h-[60%]" : "h-full"} overflow-hidden`}>
          <div className="w-full h-full aspect-[16/9]">
            <img
              src={imageSrc}
              alt={item.title || "Image"}
              className={`w-full h-full  transition-transform duration-300 hover:scale-[1.05] ${getRoundedClass(
                true
              )}`}
            />
          </div>
        </div>
      )}

      {hasText && (
        <div className={`flex flex-col px-2 py-1 ${hasImage ? "h-[40%]" : "h-full"}`}>
          {item.title && <h4 className="text-sm font-semibold mb-1 line-clamp-1">{item.title}</h4>}
          {item.description && <p className="text-[10px] opacity-90 line-clamp-3">{item.description}</p>}
        </div>
      )}

      {!imageFirst && hasImage && (
        <div className={`w-full ${hasText ? "h-[60%]" : "h-full"} overflow-hidden`}>
          <div className="w-full h-full aspect-[16/9]">
            <img
              src={imageSrc}
              alt={item.title || "Image"}
              className={`w-full h-full object-cover transition-transform duration-300 hover:scale-[1.05] ${getRoundedClass(
                false
              )}`}
            />
          </div>
        </div>
      )}
    </div>
  );
}




