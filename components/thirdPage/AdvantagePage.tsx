"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Advantage } from "@/types/advantage";

export default function AdvantagePage() {
  const [data, setData] = useState<Advantage | null>(null);
  const [loading, setLoading] = useState(true);
  const [page] = useState(1);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const res = await fetch(`/api/thirdpage/advantages?page=${page}&limit=5`);
        if (!res.ok) throw new Error("Failed to fetch");
        const json = await res.json();
        if (json.data && json.data.length > 0) setData(json.data[0]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [page]);

  if (loading) return <div className="p-6 text-center text-xl">Loading...</div>;
  if (!data) return <div className="p-6 text-center text-xl">No data found</div>;

  return (
    <div
      className="w-full bg-cover bg-center py-12 px-4 md:px-8"
      style={{ backgroundImage: `url(${data.backgroundImageUrl})` }}
    >
      {/* Heading & Subheading */}
      <div className="text-center mb-10 max-w-3xl mx-auto">
        <p className="text-base md:text-xl text-white mt-2 md:mt-4 drop-shadow">{data.heading}</p>
        <h1 className="md:text-4xl font-bold text-white drop-shadow-lg">{data.subHeading}</h1>
      </div>

      {/* Content Section */}
      <div className="flex flex-col md:flex-row items-start md:items-stretch gap-8 md:gap-12 max-w-6xl mx-auto">
        {/* Left Image */}
        <div className="md:w-1/2 w-full flex justify-center md:justify-start">
          <div className="relative w-full h-[300px] md:h-[500px] lg:h-[550px]">
            <Image
              src={data.imageUrl || "/placeholder.png"}
              alt={data.heading}
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Right Advantages List */}
        <div className="md:w-1/2 w-full flex flex-col gap-4">
          {data.advantages.map((item) => (
            <div
              key={item.icon}
              className="flex items-start gap-3 text-white  bg-opacity-60 p-3 md:p-4 rounded-xl shadow-md hover:scale-105 transition-transform duration-300"
            >
              <div className="relative w-12 h-12 flex-shrink-0">
                <Image
                  src={item.icon}
                  alt="icon"
                  fill
                  className="object-contain"
                />
              </div>
              <p className="text-white text-sm md:text-base font-medium">{item.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
