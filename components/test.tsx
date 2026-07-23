"use client";

import Player from "lottie-react";
import animationData from "@/public/lottie/test3.json";

interface LottieSectionProps {
  title: string;
}

export default function LottieSection({ title }: LottieSectionProps) {
  return (
    <div className="hidden md:flex md:w-1/2 relative">
      {/* Use aspect-w-16 aspect-h-9 to preserve 16:9 ratio */}
      <div className="w-full aspect-w-16 aspect-h-9 relative">
        <Player
          animationData={animationData}
          loop
          autoplay
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
        <div className="absolute inset-0 flex items-center justify-center z-30 px-4">
          <h1 className="text-white text-3xl md:text-4xl font-bold text-center">
            {title}
          </h1>
        </div>
      </div>
    </div>
  );
}
