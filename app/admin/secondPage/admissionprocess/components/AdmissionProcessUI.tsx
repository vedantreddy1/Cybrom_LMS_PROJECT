"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import axios from "axios";
import Link from "next/link";
import { toast } from "sonner";
import Image from "next/image";

type AlumniFormData = {
  heading: string;
  companylogo: string[];
  title: string;
  alumni: {
    logo: string;
    title: string;
    description: string;
  }[];
  cards: {
    bgcolor: string;
    title: string;
    description: string;
  }[];
  buttontext: string;
  buttonlink: string;
  bgimage: string;
};

export default function AdmissionProcessUIPage() {
  const [alumniData, setAlumniData] = useState<AlumniFormData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const response = await axios.get('/api/secondPage/admissionprocess');
      setAlumniData(response.data?.data[0] || null);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load Alumni ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // 🔹 Skeleton loader
  if (loading) {
    return (
      <section className="w-full min-h-screen px-6 py-10 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left side skeleton */}
          <article className="space-y-6">
            <div className="flex flex-wrap gap-4 mb-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-12 w-28 bg-gray-700 rounded-md" />
              ))}
            </div>
            <div className="h-8 w-60 bg-gray-700 rounded-md" />
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="h-10 w-10 bg-gray-700 rounded-full" />
                  <div className="space-y-2">
                    <div className="h-4 w-32 bg-gray-700 rounded-md" />
                    <div className="h-3 w-48 bg-gray-700 rounded-md" />
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-6 space-y-3 md:ml-10 ml-0">
              <div className="h-4 w-40 bg-gray-700 rounded-md" />
              <div className="h-12 w-64 bg-gray-700 rounded-md" />
            </div>
          </article>

          {/* Right side skeleton (cards) */}
          <div className="relative h-auto md:h-[600px] flex flex-col md:block gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="w-full md:w-66 p-4 rounded-md shadow-xl relative bg-gray-700/60 h-32"
              >
                <div className="absolute left-3 -top-6 h-12 w-12 bg-gray-600 rounded-full" />
                <div className="bg-gray-600/70 rounded-md p-3 mt-8 h-16" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

if (!alumniData) {
  return null;
}


  return (
    <>
      {/* Actual UI */}
      <section
        className="relative w-full min-h-screen px-6 py-10"
        style={{
          backgroundImage: `url(${alumniData.bgimage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* ================= LEFT SIDE ================= */}
          <article className="space-y-6">
            {/* Company Logos */}
            {alumniData.companylogo?.length > 0 && (
              <div className="flex flex-wrap items-center gap-4 mb-6">
                {alumniData.companylogo.map((item, index) => (
                  <Image
                    key={index}
                    src={item}
                    alt={`Company Logo ${index + 1}`}
                    height={80}
                    width={180}
                    className="object-contain rounded-md"
                    loading="lazy"
                  />
                ))}
              </div>
            )}

            {/* Heading */}
            <h2 className="text-2xl md:text-3xl font-bold text-orange-400">
              {alumniData.heading}
            </h2>

            {/* Alumni Details */}
            <div className="space-y-5">
              {alumniData.alumni.map((item, index) => (
                <div key={index} className="flex gap-3 items-start">
                  <Image
                    src={item.logo}
                    height={40}
                    width={40}
                    alt={`${item.title} Logo`}
                    className="md:object-contain md:mt-0 size-10 mt-5"
                    loading="lazy"
                  />
                  <div>
                    <h2 className="font-semibold text-white text-lg">
                      {item.title}
                    </h2>
                    <p className="text-gray-200 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-6 space-y-3 md:ml-10 ml-0">
              <h2 className="font-bold text-white">{alumniData.title}</h2>
              <Button
                asChild
                className="bg-[#F9A620] w-full md:w-80 text-black font-bold hover:bg-[#F9A620]/90 text-md p-5 rounded-md"
              >
                <Link
                  href={alumniData.buttonlink || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {alumniData.buttontext || "Join Now"}
                </Link>
              </Button>
            </div>
          </article>

          {/* ================= RIGHT SIDE ================= */}
          <div className="relative h-auto md:h-[600px] flex flex-col md:block gap-6">
            {alumniData.cards?.map((card, idx) => {
              const positions = [
                "top-0 md:right-5 right-0 md:-rotate-10 rotate-0",
                "md:top-35 top-0 md:left-1 left-0 right-10 md:rotate-10 rotate-0",
                "md:top-80 top-0 md:right-5 right-0 md:-rotate-10 rotate-0",
                "md:top-108 top-0 md:left-1 left-0 md:rotate-10 rotate-0",
              ];

              const dottedlines = [
                "z-2 -top-10 right-50 -rotate-35 h-50",
                "z-2 top-20 left-70 right-1 -rotate-20 h-50",
                "top-2 right-58 -rotate-20 h-50",
              ];

              const dottedImage = ["vector2.png", "vector2.png", "vector2.png"];

              return (
                <div
                  key={idx}
                  className={`w-full md:w-auto relative md:absolute ${positions[idx] || ""
                    }`}
                >
                  {/* dotted line connector (desktop only) */}
                  {dottedImage[idx] && (
                    <Image
                      src={`/images/${dottedImage[idx]}`}
                      alt={`connector-${idx + 1}`}
                      width={300}
                      height={200}
                      className={`hidden md:block absolute z-0 ${dottedlines[idx] || ""
                        }`}
                    />
                  )}

                  {/* card box */}
                  <div
                    className="w-full md:w-66 p-4 rounded-md shadow-xl relative z-10"
                    style={{ backgroundColor: card.bgcolor }}
                  >
                    <div className="absolute left-3 -top-6 rounded-full h-12 w-12 flex items-center justify-center text-gray-100 text-4xl font-semibold">
                      {String(idx + 1).padStart(2, "0")}
                    </div>

                    {/* black dot only on desktop */}
                    <div className="absolute left-33 top-1 rounded-full bg-black h-5 w-5 hidden md:block" />

                    <div className="bg-[#FFFFFF66] rounded-md p-3 mt-8 md:mt-5">
                      <h4 className="text-md font-bold text-black">
                        {card.title}
                      </h4>
                      <p className="text-sm text-black/80 mt-2">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
