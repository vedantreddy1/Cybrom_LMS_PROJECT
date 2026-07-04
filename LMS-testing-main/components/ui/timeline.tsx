'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';

interface TimelineEntry {
  title: string;
  Uniqkey: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  // ✅ Dynamically update height using ResizeObserver
  useEffect(() => {
    const updateHeight = () => {
      if (lineRef.current) {
        const rect = lineRef.current.getBoundingClientRect();
        setHeight(rect.height);
      }
    };

    updateHeight();

    const resizeObserver = new ResizeObserver(() => {
      updateHeight();
    });

    if (lineRef.current) {
      resizeObserver.observe(lineRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 10%', 'end 60%'],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className=" mx-6 rounded-2xl  font-sans md:px-10"
      ref={containerRef}
    >
     <div className="max-w-full mx-auto  px-4 md:px-8 lg:px-10 flex flex-col items-center text-center">
  {/* <h2 className="h-11 text-center justify-center text-orange-400 text-5xl font-bold font-['Montserrat'] uppercase leading-10">
    Benefits 
  </h2> */}
   <h2 className="text-2xl sm:text-3xl font-bold mt-12 text-center">
              <span className="text-[#DB5616]">
                 Benefits
              </span>
              <span className="text-black">
                Section
              </span>
            </h2>
  <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-[24px] ">
    Track Classes, Submissions, Results & More with Ease
  </p>
</div>


      <div ref={lineRef} className="relative max-w-full mx-auto pb-20">
        {data.map((item) => (
          <div
            key={item.Uniqkey}
            className="flex justify-start pt-10 md:pt-16 md:gap-10"
          >
            {/* Sticky Left Side (Year + Dot) */}
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-10 absolute left-3 w-10 rounded-full bg-white dark:bg-black flex items-center justify-center">
                <div className="h-4 w-4 rounded-full bg-neutral-200 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 p-2" />
              </div>
              <h3 className="hidden md:block text-xl md:pl-20 md:text-5xl font-bold text-neutral-500 dark:text-neutral-500">
                {item.title}
              </h3>
            </div>

            {/* Right Side (Content) */}
            <div className="relative pl-20 pr-4 md:pl-4 w-full">
              <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-neutral-500 dark:text-neutral-500">
                {item.title}
              </h3>
              {item.content}
            </div>
          </div>
        ))}

        {/* Animated Vertical Line */}
        <div
          style={{
            height: height + 'px',
          }}
          className="absolute left-8 top-0 overflow-hidden w-[2px] 
            bg-gradient-to-b from-transparent via-neutral-200 dark:via-neutral-700 to-transparent 
            [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
              minHeight: 20, // fallback to avoid disappearing
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-purple-500 via-blue-500 to-transparent rounded-full"
          />
        </div>
      </div>
    </div>
  );
};