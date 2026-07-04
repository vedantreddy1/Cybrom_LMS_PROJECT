"use client";

import React, { useEffect, useState } from "react";

type OrbitData = {
  title: string;
  subtitle: string;
  ratings: number;
  studentsCount: number;
  description: string;
  images: string[];
};

export default function TopHalfContentOrbitFirst() {
  const [data, setData] = useState<OrbitData | null>(null);
  const [angleOffset, setAngleOffset] = useState(0);
  const [radius, setRadius] = useState(300);
  const [imgSize, setImgSize] = useState(100);
  const [slots, setSlots] = useState(20);

  const topMargin = 50;
  const speed = 5; // degrees/sec

  // Fetch data
  useEffect(() => {
    (async () => {
      const res = await fetch("/api/orbit");
      const json: OrbitData[] = await res.json();
      setData(json[0]);
    })();
  }, []);

  // Responsive layout
  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;

      if (width < 640) {
        // mobile
        setRadius(280);
        setImgSize(50);
        setSlots(10);
      } else if (width >= 640 && width < 1024) {
        // md
        setRadius(280);
        setImgSize(70);
        setSlots(10);
      } else {
        // lg
        setRadius(380);
        setImgSize(100);
        setSlots(20);
      }
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  // Rotation
  useEffect(() => {
    let lastTime = performance.now();

    const tick = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;
      setAngleOffset(a => (a + speed * delta) % 360);
      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, []);

  if (!data) return <p>Loading…</p>;

  const totalImages = data.images.length;
  const orbitImages = Array.from({ length: slots }).map(
    (_, i) => data.images[i % totalImages]
  );

  return (
    <div className="relative w-full flex justify-center" style={{ marginTop: topMargin }}>
      {/* Orbit container */}
      <div
        className="relative overflow-hidden"
        style={{ width: radius * 2 + imgSize, height: radius + imgSize }}
      >
        {orbitImages.map((img, i) => {
          const baseAngle = (360 / slots) * i;
          const theta = ((baseAngle + angleOffset) * Math.PI) / 180;

          const centerX = (radius * 2 + imgSize) / 2;
          const x = centerX + radius * Math.cos(theta);
          const y = radius * Math.sin(theta);

          return (
            <img
              key={i}
              src={img}
              alt={`img-${i}`}
              className="absolute rounded-3xl border-2 border-white shadow-md"
              style={{
                width: imgSize,
                height: imgSize,
                left: x,
                top: topMargin + radius - y,
                transform: "translate(-50%, -50%)",
              }}
            />
          );
        })}
      </div>

      {/* Center content */}
      <div
        className="absolute left-1/2 top-2/3 -translate-x-1/2 -translate-y-1/2 text-center px-4 sm:px-6"
        style={{ width: "90%", maxWidth: 400 }}
      >
        <div className="font-bold text-xl sm:text-2xl">{data.title}</div>
        <div className="text-lg sm:text-xl">{data.subtitle}</div>
        <div className="text-sm sm:text-base opacity-70 line-clamp-3 break-words">
          {data.description}
        </div>
      </div>
    </div>
  );
}
