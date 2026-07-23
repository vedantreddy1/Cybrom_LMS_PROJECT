"use client";

import React, { useMemo } from "react";

type Props = {
  images?: string[];
  radius?: number;       // orbit radius
  imgSize?: number;      // size of each orbiting image
  speed?: number;        // seconds per full rotation
  contentWidth?: number; // width of top-half content
  slots?: number;        // number of positions to fill the semicircle
};

export default function TopHalfContentOrbit({
  images = [
    "https://placekitten.com/80/80",
    "https://placekitten.com/81/80",
    "https://placekitten.com/82/80",
    "https://placekitten.com/83/80",
    "https://placekitten.com/84/80",
  ],
  radius = 500,
  imgSize = 90,
  speed = 20,
  contentWidth = 1200,
  slots = 10,
}: Props) {
  const size = radius * 2;

  // Calculate positions for top 180° semicircle
  const positions = useMemo(() => {
    const posArray = [];
    for (let i = 0; i < slots; i++) {
      const angle = (Math.PI * i) / (slots - 1) - Math.PI / 2; // -90° to 90°
      const x = radius + radius * Math.cos(angle) - imgSize / 2;
      const y = radius + radius * Math.sin(angle) - imgSize / 2;
      posArray.push({ x, y, img: images[i % images.length] }); 
    }
    return posArray;
  }, [images, radius, imgSize, slots]);

  return (
    <div
      className="relative mx-auto"
      style={{ width: Math.max(size, contentWidth), height: radius }}
    >
      <style>{`
        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); } /* clockwise rotation */
        }
      `}</style>

      {/* Rotating images with staggered positions for smooth clock effect */}
      <div className="absolute inset-0 overflow-hidden">
        {positions.map((pos, i) => (
          <div
            key={i}
            className="absolute mt-12"
            style={{
              width: size,
              height: size,
              top: 0,
              left: 0,
              animation: `orbit ${speed}s linear infinite`,
              transformOrigin: "50% 50%",
              animationDelay: `${(speed / slots) * i}s`, // stagger images
            }}
          >
            <img
              src={pos.img}
              alt={`img-${i}`}
              width={imgSize}
              height={imgSize}
              className="absolute rounded-full border-2 border-white shadow-md"
              style={{ width: imgSize, height: imgSize, left: pos.x, top: pos.y }}
            />
          </div>
        ))}
      </div>

      {/* Content centered inside semicircle */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center text-center px-6"
        style={{
          width: contentWidth,
          height: radius,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div className="max-w-full text-black">
          <div className="text-xs font-medium">4.9 ratings</div>
          <div className="opacity-60 text-xs mb-4">Trusted by 1,000+ Students</div>
          <div className="text-5xl font-bold leading-tight">Ready to Power Up</div>
          <div className="text-5xl font-normal leading-tight mb-4">Your Career?</div>
          <div className="opacity-60 text-lg leading-loose">
            Join thousands of teams boosting productivity with smarter tools,
            faster workflows,
          </div>
          <div className="opacity-60 text-lg leading-loose">
            and better collaboration.
          </div>
        </div>
      </div>
    </div>
  );
}
