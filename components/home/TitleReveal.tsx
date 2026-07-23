// components/homePage/TitleReveal.tsx
"use client";

import { useEffect, useRef, useState } from "react";

export default function TitleReveal({
  heading,
  subHeading,
}: {
  heading: string;
  subHeading: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => setActive(e.isIntersecting));
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative w-full lg:pt-18 flex flex-col items-center justify-center text-center">
      <div
        className={`relative z-10 text-center px-4 transition-transform duration-800 ${
          active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <h1 className="text-2xl sm:text-4xl md:text-6xl font-semibold text-white leading-tight">{heading}</h1>
        <span className="block text-xl sm:text-3xl md:text-[4rem] lg:text-[5rem] font-bold leading-tight mt-2 text-[#FFD580]">
          {subHeading}
        </span>
      </div>
    </div>
  );
}
