"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";

type ImageItem = { url: string; _id: string };
type TestimonialDoc = { _id: string; images: ImageItem[] };

export default function StudentMarqueeClient({
  testimonialDoc: initialDoc,
}: {
  testimonialDoc: TestimonialDoc | null;
}) {
  const [testimonialDoc, setTestimonialDoc] = useState(initialDoc);
  const [loading, setLoading] = useState(!initialDoc);

  // 📌 Responsive flags
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const updateScreen = () => {
      const width = window.innerWidth;
      setIsMobile(width < 480);
      setIsTablet(width >= 480 && width < 1024);
    };

    updateScreen();
    window.addEventListener("resize", updateScreen);
    return () => window.removeEventListener("resize", updateScreen);
  }, []);

  useEffect(() => {
    if (testimonialDoc) return;
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/homepage/home-crousel");
        if (!res.ok) {
          throw new Error(`Status ${res.status}`);
        }
        const json = await res.json();
        const data = Array.isArray(json) ? json[0] : json?.data?.[0] || null;
        setTestimonialDoc(data);
      } catch (error: any) {
        console.error("Failed to load home carousel:", error);
        toast.error("Failed to load carousel ❌");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [testimonialDoc]);

  if (loading)
    return (
      <section className="overflow-hidden">
        <div className="flex items-center justify-center gap-6 px-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="w-[160px] h-[100px] bg-gray-300 rounded-2xl animate-pulse"
            />
          ))}
        </div>
      </section>
    );

  if (!testimonialDoc || !testimonialDoc.images?.length) return null;

  // 📌 Responsive wave pattern
  const sizePattern = isMobile
    ? [150, 120, 100, 120, 150]
    : isTablet
      ? [220, 180, 150, 180, 220]
      : [360, 360, 360, 360, 360];

  // const offsetPattern = isMobile
  //   ? [-10, 10, 25, 10, -10]
  //   : isTablet
  //   ? [-20, 15, 40, 15, -20]
  //   : [-30, 20, 60, 20, -30];

  const offsetPattern = [0, 0, 0, 0, 0];

  // 🔁 Duplicate for seamless scroll
  const imagesForScroll = [
    ...testimonialDoc.images,
    ...testimonialDoc.images,
    ...testimonialDoc.images,
  ];

  return (
    <section className="py-12 overflow-hidden relative">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">Our Infrastructure</h2>
        <p className="text-gray-500 mt-2 text-sm md:text-base">
          A glimpse of our modern facilities and campus environment
        </p>
      </div>

      <div className="marquee">
        <div className="track">
          {imagesForScroll.map((img, index) => {
            const width = sizePattern[index % sizePattern.length];
            const offset = offsetPattern[index % offsetPattern.length];

            return (
              <div
                key={`${img._id}-${index}`}
                className="inline-block flex-shrink-0 mx-4 transition-all duration-700 ease-in-out"
                style={{
                  width: `${width}px`,
                  height: `${width * 0.85}px`,
                  transform: `translateY(${offset}px)`,
                }}
              >
                <div className="w-full h-full overflow-hidden rounded-2xl shadow-md">
                  <Image
                    src={img.url}
                    alt={`testimonial-${index}`}
                    loading="lazy"
                    width={width}
                    height={width * 0.85}
                    className="w-full h-full object-contain  rounded-2xl"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .marquee {
          position: relative;
          overflow: hidden;
          white-space: nowrap;
          width: 100%;
          height: 260px;
          display: flex;
          align-items: center;
        }

        @media (min-width: 480px) {
          .marquee {
            height: 290px;
          }
        }

        @media (min-width: 1024px) {
          .marquee {
            height: 320px;
          }
        }

        .track {
          display: flex;
          width: max-content;
          animation: marquee-scroll 40s linear infinite;
          align-items: center;
        }

        @keyframes marquee-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
      `}</style>
    </section>
  );
}
