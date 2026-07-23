// components/homePage/HeroVideo.tsx
"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroVideo({ src = "/videos/cybromhero.mp4" }: { src?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Only enable on larger screens
    if (window.innerWidth <= 1024) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShowVideo(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 w-full h-full">
      {showVideo ? (
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        // Low-size poster fallback (use a very small WebP)
        <img src="/images/hero-poster-small.webp" alt="hero poster" width={1920} height={1080} className="absolute inset-0 w-full h-full object-cover opacity-80" />
      )}
    </div>
  );
}
