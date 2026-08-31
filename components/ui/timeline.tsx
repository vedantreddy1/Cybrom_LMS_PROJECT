// 'use client';

// import { useScroll, useTransform, motion } from 'framer-motion';
// import React, { useEffect, useRef, useState } from 'react';

// interface TimelineEntry {
//   title: string;
//   Uniqkey: string;
//   content: React.ReactNode;
// }

// export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const lineRef = useRef<HTMLDivElement>(null);
//   const [height, setHeight] = useState(0);

//   // ✅ Dynamically update height using ResizeObserver
//   useEffect(() => {
//     const updateHeight = () => {
//       if (lineRef.current) {
//         const rect = lineRef.current.getBoundingClientRect();
//         setHeight(rect.height);
//       }
//     };

//     updateHeight();

//     const resizeObserver = new ResizeObserver(() => {
//       updateHeight();
//     });

//     if (lineRef.current) {
//       resizeObserver.observe(lineRef.current);
//     }

//     return () => {
//       resizeObserver.disconnect();
//     };
//   }, []);

//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ['start 10%', 'end 60%'],
//   });

//   const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
//   const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

//   return (
//     <div
//       className=" mx-6 rounded-2xl  font-sans md:px-10"
//       ref={containerRef}
//     >
//      <div className="max-w-full mx-auto  px-4 md:px-8 lg:px-10 flex flex-col items-center text-center">
//   {/* <h2 className="h-11 text-center justify-center text-orange-400 text-5xl font-bold font-['Montserrat'] uppercase leading-10">
//     Benefits
//   </h2> */}
//    <h2 className="text-2xl sm:text-3xl font-bold mt-12 text-center">
//               <span className="text-[#DB5616]">
//                  Benefits
//               </span>
//               <span className="text-black">
//                 Section
//               </span>
//             </h2>
//   <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-[24px] ">
//     Track Classes, Submissions, Results & More with Ease
//   </p>
// </div>

//       <div ref={lineRef} className="relative max-w-full mx-auto pb-20">
//         {data.map((item) => (
//           <div
//             key={item.Uniqkey}
//             className="flex justify-start pt-10 md:pt-16 md:gap-10"
//           >
//             {/* Sticky Left Side (Year + Dot) */}
//             <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
//               <div className="h-10 absolute left-3 w-10 rounded-full bg-white dark:bg-black flex items-center justify-center">
//                 <div className="h-4 w-4 rounded-full bg-neutral-200 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 p-2" />
//               </div>
//               <h3 className="hidden md:block text-xl md:pl-20 md:text-5xl font-bold text-neutral-500 dark:text-neutral-500">
//                 {item.title}
//               </h3>
//             </div>

//             {/* Right Side (Content) */}
//             <div className="relative pl-20 pr-4 md:pl-4 w-full">
//               <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-neutral-500 dark:text-neutral-500">
//                 {item.title}
//               </h3>
//               {item.content}
//             </div>
//           </div>
//         ))}

//         {/* Animated Vertical Line */}
//         <div
//           style={{
//             height: height + 'px',
//           }}
//           className="absolute left-8 top-0 overflow-hidden w-[2px]
//             bg-gradient-to-b from-transparent via-neutral-200 dark:via-neutral-700 to-transparent
//             [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
//         >
//           <motion.div
//             style={{
//               height: heightTransform,
//               opacity: opacityTransform,
//               minHeight: 20, // fallback to avoid disappearing
//             }}
//             className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-purple-500 via-blue-500 to-transparent rounded-full"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

"use client";

import React, { useEffect, useRef, useState } from "react";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface TimelineEntry {
  title: string;
  Uniqkey: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);
  const [routeHeight, setRouteHeight] = useState(0);

  // -------------------------------------------------------
  // Wait until browser hydration is complete
  // -------------------------------------------------------

  useEffect(() => {
    setMounted(true);
  }, []);

  // -------------------------------------------------------
  // Measure roadmap height
  // -------------------------------------------------------

  useEffect(() => {
    if (!mounted) return;

    const updateHeight = () => {
      if (!routeRef.current) return;

      setRouteHeight(routeRef.current.scrollHeight);
    };

    updateHeight();

    const observer = new ResizeObserver(() => {
      updateHeight();
    });

    if (routeRef.current) {
      observer.observe(routeRef.current);
    }

    window.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, [mounted, data]);

  if (!data.length) {
    return null;
  }

  return (
    <section
      ref={containerRef}
      className="
        relative
        w-full
        overflow-hidden
        bg-white
        px-4
        pb-24
        pt-20
        md:px-8
        md:pb-32
        md:pt-28
      "
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mx-auto mb-20 max-w-4xl text-center md:mb-28">
        {/* <div className="mb-4 flex items-center justify-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#DB5616]" />

          <span className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#DB5616]">
            Why Cybrom
          </span>

          <span className="h-1.5 w-1.5 rounded-full bg-[#DB5616]" />
        </div> */}

        <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
          Benefits <span className="text-[#DB5616]">That Matter</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base md:text-lg">
          Track classes, submissions, results and your learning journey with
          ease.
        </p>
      </div>

      {/* =====================================================
          ROADMAP
      ====================================================== */}

      <div ref={routeRef} className="relative mx-auto max-w-7xl">
        {/* ===================================================
            DESKTOP ROAD
        ==================================================== */}

        <div
          className="
            pointer-events-none
            absolute
            bottom-0
            left-1/2
            top-0
            hidden
            w-[4px]
            -translate-x-1/2
            md:block
          "
        >
          {/* Base dashed road */}

          <div
            className="
              absolute
              inset-0
              border-l-[2px]
              border-dashed
              border-orange-200
            "
          />

          {/* Animated road */}

          {mounted && (
            <ScrollProgressLine
              containerRef={containerRef}
              height={routeHeight}
            />
          )}
        </div>

        {/* ===================================================
            MOBILE ROAD
        ==================================================== */}

        <div
          className="
            pointer-events-none
            absolute
            bottom-0
            left-[17px]
            top-0
            w-[2px]
            md:hidden
          "
        >
          <div
            className="
              absolute
              inset-0
              border-l-2
              border-dashed
              border-orange-200
            "
          />

          {mounted && (
            <ScrollProgressLine
              containerRef={containerRef}
              height={routeHeight}
            />
          )}
        </div>

        {/* ===================================================
            ROADMAP ITEMS
        ==================================================== */}

        <div className="relative space-y-20 md:space-y-28">
          {data.map((item, index) => {
            const isEven = index % 2 === 0;
            const number = String(index + 1).padStart(2, "0");

            return (
              <motion.div
                key={item.Uniqkey}
                initial={{
                  opacity: 0,
                  y: 50,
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
                className="relative"
              >
                {/* =========================================
                    DESKTOP
                ========================================== */}

                <div className="hidden min-h-[260px] items-center md:grid md:grid-cols-[1fr_100px_1fr]">
                  {/* LEFT */}

                  <div
                    className={`
                      flex
                      items-center
                      ${isEven ? "justify-end pr-14" : "justify-start pl-14"}
                    `}
                  >
                    {isEven ? (
                      <RoadmapLabel
                        number={number}
                        title={item.title}
                        side="left"
                      />
                    ) : (
                      item.content
                    )}
                  </div>

                  {/* CHECKPOINT */}

                  <div className="relative z-20 flex justify-center">
                    <Checkpoint />
                  </div>

                  {/* RIGHT */}

                  <div
                    className={`
                      flex
                      items-center
                      ${isEven ? "justify-start pl-14" : "justify-end pr-14"}
                    `}
                  >
                    {isEven ? (
                      item.content
                    ) : (
                      <RoadmapLabel
                        number={number}
                        title={item.title}
                        side="right"
                      />
                    )}
                  </div>
                </div>

                {/* =========================================
                    MOBILE
                ========================================== */}

                <div className="relative pl-12 md:hidden">
                  <div className="absolute left-[-5px] top-8 z-20">
                    <Checkpoint />
                  </div>

                  <div className="mb-6">
                    <RoadmapLabel
                      number={number}
                      title={item.title}
                      side="left"
                      mobile
                    />
                  </div>

                  {item.content}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ===================================================
            FINISH
        ==================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.6,
          }}
          viewport={{
            once: true,
          }}
          className="
            relative
            z-20
            mx-auto
            mt-16
            flex
            w-fit
            flex-col
            items-center
          "
        >
          <div
            className="
              relative
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-full
              border-4
              border-white
              bg-[#DB5616]
              shadow-[0_8px_30px_rgba(219,86,22,0.3)]
            "
          >
            <span className="text-xl text-white">✓</span>
          </div>

          <div
            className="
              mt-3
              rounded-full
              bg-orange-50
              px-4
              py-2
              text-xs
              font-bold
              text-[#DB5616]
            "
          >
            Your journey continues
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// =========================================================
// SCROLL PROGRESS
// =========================================================

function ScrollProgressLine({
  containerRef,
  height,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  height: number;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 15%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    mass: 0.2,
  });

  const lineHeight = useTransform(smoothProgress, [0, 1], [0, height]);

  const opacity = useTransform(smoothProgress, [0, 0.05], [0, 1]);

  return (
    <motion.div
      style={{
        height: lineHeight,
        opacity,
      }}
      className="
        absolute
        left-[-1px]
        top-0
        w-[3px]
        rounded-full
        bg-gradient-to-b
        from-[#DB5616]
        via-orange-400
        to-[#DB5616]
      "
    />
  );
}

// =========================================================
// ROADMAP LABEL
// =========================================================

function RoadmapLabel({
  number,
  title,
  side,
  mobile = false,
}: {
  number: string;
  title: string;
  side: "left" | "right";
  mobile?: boolean;
}) {
  return (
    <div
      className={`
        max-w-sm
        ${mobile ? "text-left" : ""}
        ${side === "right" ? "text-left" : "text-right"}
      `}
    >
      <div
        className={`
          font-black
          leading-none
          text-orange-100
          md:text-7xl
          ${mobile ? "text-5xl" : "text-6xl"}
        `}
      >
        {number}
      </div>

      <h3
        className="
          mt-1
          text-2xl
          font-extrabold
          tracking-tight
          text-slate-900
          md:text-3xl
        "
      >
        {title}
      </h3>

      <div
        className={`
          mt-3
          flex
          items-center
          gap-2
          text-[10px]
          font-bold
          uppercase
          tracking-[0.2em]
          text-[#DB5616]
          ${side === "left" && !mobile ? "justify-end" : "justify-start"}
        `}
      >
        <span className="h-1 w-1 rounded-full bg-[#DB5616]" />
        Learning milestone
      </div>
    </div>
  );
}

// =========================================================
// CHECKPOINT
// =========================================================

function Checkpoint() {
  return (
    <div className="relative flex h-14 w-14 items-center justify-center">
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          inset-0
          rounded-full
          bg-orange-300
        "
      />

      <div
        className="
          relative
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-full
          border-4
          border-white
          bg-[#DB5616]
          shadow-[0_6px_25px_rgba(219,86,22,0.35)]
        "
      >
        <div className="h-3 w-3 rounded-full bg-white" />
      </div>
    </div>
  );
}