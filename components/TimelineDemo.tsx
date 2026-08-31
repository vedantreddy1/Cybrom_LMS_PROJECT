// "use client";

// import React, { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import { Timeline } from "@/components/ui/timeline";

// // 🧩 Types
// interface TimelineItem {
//   sectionName: string;
//   colorCode: string;
//   uniqKey: string;
//   items: {
//     title: string;
//     description: string;
//     images: string[];
//     bgColor?: string; // Optional per-card color
//   }[];
// }

// interface TimelineEntry {
//   title: string;
//   Uniqkey: string;
//   content: React.ReactNode;
// }

// // 🧱 Main Component
// export function TimelineDemo() {
//   const [data, setData] = useState<TimelineEntry[]>([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await fetch("/api/firstpage/benefits");
//         if (!res.ok) throw new Error("Failed to fetch timeline data");

//         const benefits = await res.json();

//         const timelines: TimelineItem[] = benefits?.flatMap((doc: any) =>
//           doc?.sections?.map((section: any) => ({
//             sectionName: section.sectionName,
//             colorCode: section.colorCode || "#000000",
//             uniqKey: section._id,
//             items: section.items.map((item: any) => ({
//               title: item.title,
//               description: item.description,
//               images: item.images || [],
//               bgColor: item.bgColor || "#ffffff", // per-card color optional
//             })),
//           }))
//         );

//         const formatted: TimelineEntry[] = timelines.map((section, index) => ({
//           title: section.sectionName,
//           Uniqkey: section.uniqKey,
//           content: (
//             <AnimatedSection
//               index={index}
//               items={section.items}
//               colorCode={section.colorCode}
//             />
//           ),
//         }));

//         setData(formatted);
//       } catch (error) {
//         console.error("Failed to fetch timeline data:", error);
//       }
//     };

//     fetchData();
//   }, []);

//   return (
//     <div className="relative w-full overflow-hidden">
//       <Timeline data={data} />
//     </div>
//   );
// }

// // ✨ Section Animation Wrapper
// function AnimatedSection({
//   index,
//   items,
//   colorCode,
// }: {
//   index: number;
//   items: { title: string; description: string; images: string[]; bgColor?: string }[];
//   colorCode: string;
// }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, x: -60 }}
//       whileInView={{ opacity: 1, x: 0 }}
//       transition={{ duration: 0.8, ease: "easeOut" }}
//       viewport={{ once: true, amount: 0.3 }}
//       className="space-y-6 md:overflow-hidden overflow-visible"
//     >
//       <DynamicCardLayout index={index} items={items} colorCode={colorCode} />
//     </motion.div>
//   );
// }

// // 🧠 Smart Responsive Card Layout
// function DynamicCardLayout({
//   index,
//   items,
//   colorCode,
// }: {
//   index: number;
//   items: { title: string; description: string; images: string[]; bgColor?: string }[];
//   colorCode: string;
// }) {
//   const count = items.length;

//   return (
//  <div className="flex flex-wrap gap-2 w-full justify-center">
//   {items.map((item, i) => {
//     let mobileWidth = "w-[95%]"; // default mobile width
//     let desktopWidth = "md:w-full"; // default desktop width

//     // 🧩 5-card layout logic
//     if (count === 1) {

//       desktopWidth = "md:w-[96%]";
//     } else if (count === 2) {

//       desktopWidth = "md:w-[47%]";
//     } else if (count === 3) {

//       desktopWidth = "md:w-[31%]";
//     } else if (count === 4) {

//       desktopWidth = "md:w-[47%]";
//     } else if (count === 5) {
//       if (i < 3) {

//         desktopWidth = "md:w-[31%]";
//       } else if (i === 3) {

//         desktopWidth = "md:w-[39%]";
//       } else if (i === 4) {

//         desktopWidth = "md:w-[55%]";
//       }
//     } else if (count >= 6) {

//       desktopWidth = "md:w-[31%]";
//     }

//      if (count === 1) mobileWidth = "w-[95%]";
//         else if (count === 2) mobileWidth = "w-[48%]";
//         else if (count === 3) {
//           if (i < 2) mobileWidth = "w-[48%]"; // first row: 2 cards
//           else mobileWidth = "w-[50%]";        // second row: 1 card
//         } else if (count === 5) {
//           if (i < 2) mobileWidth = "w-[48%]";       // first row: 2 cards
//           else if (i < 4) mobileWidth = "w-[48%]";  // second row: 2 cards
//           else mobileWidth = "w-[98%]";             // third row: 1 card
//         } else if (count >= 4) {
//           mobileWidth = "w-[48%]";
//         }

//     return (
//       <motion.div
//         key={i}
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: i * 0.1 }}
//         viewport={{ once: true }}
//         className={`flex-shrink-0 ${mobileWidth} ${desktopWidth}`}
//       >
//         <Card item={item} index={index} colorCode={colorCode} />
//       </motion.div>
//     );
//   })}
// </div>

//   );
// }

// function Card({
//   item,
//   index,
//   colorCode,
// }: {
//   item: { title: string; description: string; images: string[]; bgColor?: string };
//   index: number;
//   colorCode: string;
// }) {
//   return (
//     <>
//       {/* Desktop Card */}
//       <div className="hidden md:block">
//         <DesktopCard item={item} index={index} colorCode={colorCode} />
//       </div>

//       {/* Mobile Card */}
//       <div className="block md:hidden">
//         <MobileCard item={item} index={index} colorCode={colorCode} />
//       </div>
//     </>
//   );
// }

// // Desktop version
// function DesktopCard({
//   item,
//   index,
//   colorCode,
// }: {
//   item: { title: string; description: string; images: string[]; bgColor?: string };
//   index: number;
//   colorCode: string;
// }) {
//   const hasImage = !!item.images?.[0];
//   const hasText = !!item.title || !!item.description;
//   const imageSrc = item.images?.[0] || "";
//   const bgColor = item.bgColor || "#ffffff";

//   const imageFirst = !(index === 1);

//   const getRoundedClass = (isTop: boolean) => (isTop ? "rounded-b-xl" : "rounded-t-xl");
//   const borderClass = index === 0 ? "border-black" : "";

//   return (
//     <div
//       className={`flex flex-col border ${borderClass} rounded-xl overflow-hidden transition-all duration-300`}
//       style={{ backgroundColor: bgColor, color: colorCode, height: "275px" }}
//     >
//       {imageFirst && hasImage && (
//         <div className={`w-full ${hasText ? "h-[65%]" : "h-full"} overflow-hidden`}>
//           <div className="w-full h-full aspect-[16/9]">
//             <img
//               src={imageSrc}
//               alt={item.title || "Image"}
//               className={`w-full h-full object-cover transition-transform duration-300 hover:scale-[1.05] ${getRoundedClass(
//                 true
//               )}`}
//             />
//           </div>
//         </div>
//       )}

//       {hasText && (
//         <div className={`flex flex-col px-3 py-2 ${hasImage ? "h-[35%]" : "h-full"}`}>
//           {item.title && <h4 className="text-base font-semibold mb-1 line-clamp-1">{item.title}</h4>}
//           {item.description && <p className="text-[12px] opacity-90 line-clamp-3">{item.description}</p>}
//         </div>
//       )}

//       {!imageFirst && hasImage && (
//         <div className={`w-full ${hasText ? "h-[65%]" : "h-full"} overflow-hidden`}>
//           <div className="w-full h-full aspect-[16/9]">
//             <img
//               src={imageSrc}
//               alt={item.title || "Image"}
//               className={`w-full h-full object-cover transition-transform duration-300 hover:scale-[1.05] ${getRoundedClass(
//                 false
//               )}`}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // Mobile version
// function MobileCard({
//   item,
//   index,
//   colorCode,
// }: {
//   item: { title: string; description: string; images: string[]; bgColor?: string };
//   index: number;
//   colorCode: string;
// }) {
//   const hasImage = !!item.images?.[0];
//   const hasText = !!item.title || !!item.description;
//   const imageSrc = item.images?.[0] || "";
//   const bgColor = item.bgColor || "#ffffff";

//   const imageFirst = !(index === 1);

//   const getRoundedClass = (isTop: boolean) => (isTop ? "rounded-b-md" : "rounded-t-md");
//   const borderClass = index === 0 ? "border-black" : "";

//   return (
//     <div
//       className={`flex flex-col border ${borderClass} rounded-md overflow-hidden transition-all duration-300`}
//       style={{ backgroundColor: bgColor, color: colorCode, height: "180px" }} // smaller height for mobile
//     >
//       {imageFirst && hasImage && (
//         <div className={`w-full ${hasText ? "h-[60%]" : "h-full"} overflow-hidden`}>
//           <div className="w-full h-full aspect-[16/9]">
//             <img
//               src={imageSrc}
//               alt={item.title || "Image"}
//               className={`w-full h-full  transition-transform duration-300 hover:scale-[1.05] ${getRoundedClass(
//                 true
//               )}`}
//             />
//           </div>
//         </div>
//       )}

//       {hasText && (
//         <div className={`flex flex-col px-2 py-1 ${hasImage ? "h-[40%]" : "h-full"}`}>
//           {item.title && <h4 className="text-sm font-semibold mb-1 line-clamp-1">{item.title}</h4>}
//           {item.description && <p className="text-[10px] opacity-90 line-clamp-3">{item.description}</p>}
//         </div>
//       )}

//       {!imageFirst && hasImage && (
//         <div className={`w-full ${hasText ? "h-[60%]" : "h-full"} overflow-hidden`}>
//           <div className="w-full h-full aspect-[16/9]">
//             <img
//               src={imageSrc}
//               alt={item.title || "Image"}
//               className={`w-full h-full object-cover transition-transform duration-300 hover:scale-[1.05] ${getRoundedClass(
//                 false
//               )}`}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Timeline } from "@/components/ui/timeline";

// ---------------------------------------------------------
// Types
// ---------------------------------------------------------

interface BenefitItem {
  title: string;
  description: string;
  images: string[];
  bgColor?: string;
}

interface TimelineItem {
  sectionName: string;
  colorCode: string;
  uniqKey: string;
  items: BenefitItem[];
}

interface TimelineEntry {
  title: string;
  Uniqkey: string;
  content: React.ReactNode;
}

// ---------------------------------------------------------
// Main
// ---------------------------------------------------------

export function TimelineDemo() {
  const [data, setData] = useState<TimelineEntry[]>([]);

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      try {
        const res = await fetch("/api/firstpage/benefits");

        if (!res.ok) {
          throw new Error("Failed to fetch timeline data");
        }

        const benefits = await res.json();

        const timelines: TimelineItem[] =
          benefits?.flatMap((doc: any) =>
            doc?.sections?.map((section: any) => ({
              sectionName: section?.sectionName || "Benefits",
              colorCode: section?.colorCode || "#DB5616",
              uniqKey: section?._id || crypto.randomUUID(),

              items:
                section?.items?.map((item: any) => ({
                  title: item?.title || "",
                  description: item?.description || "",
                  images: Array.isArray(item?.images) ? item.images : [],
                  bgColor: item?.bgColor || "#ffffff",
                })) || [],
            })),
          ) || [];

        const formatted: TimelineEntry[] = timelines
          .filter((section) => section.items.length > 0)
          .map((section, index) => ({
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

        if (!cancelled) {
          setData(formatted);
        }
      } catch (error) {
        console.error("Failed to fetch timeline data:", error);
      }
    };

    fetchData();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-white">
      <Timeline data={data} />
    </section>
  );
}

// ---------------------------------------------------------
// Animated section
// ---------------------------------------------------------

function AnimatedSection({
  index,
  items,
  colorCode,
}: {
  index: number;
  items: BenefitItem[];
  colorCode: string;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 45,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      className="w-full"
    >
      <DynamicCardLayout index={index} items={items} colorCode={colorCode} />
    </motion.div>
  );
}

// ---------------------------------------------------------
// Roadmap card layout
// ---------------------------------------------------------

function DynamicCardLayout({
  index,
  items,
  colorCode,
}: {
  index: number;
  items: BenefitItem[];
  colorCode: string;
}) {
  const isEven = index % 2 === 0;

  return (
    <div className="w-full space-y-4">
      {items.map((item, itemIndex) => (
        <motion.div
          key={`${item.title}-${itemIndex}`}
          initial={{
            opacity: 0,
            x: isEven ? 45 : -45,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.65,
            delay: itemIndex * 0.08,
            ease: "easeOut",
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          <RoadmapCard item={item} colorCode={colorCode} reverse={!isEven} />
        </motion.div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------
// Main roadmap card
// ---------------------------------------------------------

function RoadmapCard({
  item,
  colorCode,
  reverse,
}: {
  item: BenefitItem;
  colorCode: string;
  reverse: boolean;
}) {
  const image = item.images?.[0];

  return (
    <article
      className={`
        group relative overflow-hidden rounded-[24px]
        border border-slate-200
        bg-white
        shadow-[0_12px_40px_rgba(15,23,42,0.07)]
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-[0_20px_50px_rgba(15,23,42,0.12)]
      `}
    >
      {/* Orange accent */}
      <div
        className="absolute top-0 h-1 w-full"
        style={{
          backgroundColor: colorCode || "#DB5616",
        }}
      />

      <div
        className={`
          flex flex-col
          md:flex-row
          ${reverse ? "md:flex-row-reverse" : ""}
        `}
      >
        {/* Image */}
        {image ? (
          <div className="relative h-[210px] w-full shrink-0 overflow-hidden md:h-[230px] md:w-[42%]">
            <img
              src={image}
              alt={item.title || "Benefit"}
              loading="lazy"
              className="
                h-full
                w-full
                object-cover
                transition-transform
                duration-500
                group-hover:scale-105
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>
        ) : null}

        {/* Content */}
        <div className="flex min-h-[210px] flex-1 flex-col justify-center p-6 md:min-h-[230px] md:p-8">
          <div className="mb-3 flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: colorCode || "#DB5616",
              }}
            />

            <span
              className="text-[10px] font-extrabold uppercase tracking-[0.22em]"
              style={{
                color: colorCode || "#DB5616",
              }}
            >
              Why Cybrom
            </span>
          </div>

          {item.title ? (
            <h4 className="text-xl font-bold leading-tight text-slate-950 md:text-2xl">
              {item.title}
            </h4>
          ) : null}

          {item.description ? (
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 md:text-[15px]">
              {item.description}
            </p>
          ) : null}

          <div className="mt-5">
            <span
              className="
                inline-flex
                items-center
                gap-2
                text-sm
                font-semibold
                transition-all
                duration-200
                group-hover:gap-3
              "
              style={{
                color: colorCode || "#DB5616",
              }}
            >
              Explore
              <span className="text-base">→</span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}