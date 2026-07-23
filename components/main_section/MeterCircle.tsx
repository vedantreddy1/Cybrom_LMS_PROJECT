"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedMeterProps {
  target?: number;
}

export default function AnimatedMeter({ target = 50 }: AnimatedMeterProps) {
  const [counter, setCounter] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let interval: number | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            let current = 0;
            setCounter(0);
 
            interval = window.setInterval(() => {
              current += 1;
              setCounter(current);
              if (current >= target && interval) {
                clearInterval(interval);
              }
            }, 20);
          } else {
            if (interval) clearInterval(interval);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
      if (interval) clearInterval(interval);
    };
  }, [target]);

  const strokeDasharray = 2 * Math.PI * 60; // 2πr, r=60
  const strokeDashoffset = strokeDasharray - (strokeDasharray * counter) / 100;

  return (
    <div ref={sectionRef} className="w-full flex justify-center">
      <div className="bg-[#fe8c3f] rounded-2xl p-4 md:p-6 flex md:flex-col flex-row items-center justify-center w-full max-w-lg mx-auto gap-6">
        
        {/* Circle */}
        <div className="relative w-[150px] sm:w-[180px] md:w-[300px] h-[130px] sm:h-[160px] md:h-[350px] flex-shrink-0">
          <svg className="w-full h-full" viewBox="0 0 140 140">
            <defs>
              <linearGradient id="grad-circle" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffd966" />
                <stop offset="40%" stopColor="#ff7a18" />
                <stop offset="75%" stopColor="#ff4b5c" />
                <stop offset="100%" stopColor="#ff1ac2" />
              </linearGradient>
            </defs>

            <circle cx="70" cy="70" r="60" stroke="#ffffff33" strokeWidth="10" fill="none" />
            <circle
              cx="70"
              cy="70"
              r="60"
              stroke="url(#grad-circle)"
              strokeWidth="10"
              fill="none"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              transform="rotate(90 70 70)"
              style={{
                transition: "stroke-dashoffset 0.25s ease-out",
                filter: "drop-shadow(0 0 4px #ffd966) drop-shadow(0 0 2px #ff7a18)",
              }}
            />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-4xl md:text-6xl font-extrabold text-black" aria-label={`${counter} percent`}>
              {counter}%
            </p>
          </div>
        </div>

        {/* Text Section */}
        <div className="text-center md:text-center flex flex-col justify-center items-center md:items-center gap-2 w-full">
          <p className="text-lg md:text-2xl font-medium text-gray-700">
            Pay Partial Fees after
          </p>
          <h2 className="text-2xl md:text-6xl font-extrabold text-gray-900">
            PLACEMENT
          </h2>
          <h2 className="text-lg md:text-2xl font-medium text-gray-700">
            learn. Earn. Grow
          </h2>
        </div>
      </div>
    </div>
  );
}
