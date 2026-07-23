"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

type ContentData = {
  title: string;
  description: string;
  image: string;
};

type SmartDashboardData = {
  _id: string;
  slug: string;
  title: string;
  description: string;
  contents: ContentData[];
};

export default function SmartDashboard() {
  const [dashboardData, setDashboardData] = useState<SmartDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  const loadDashboard = async () => {
    try {
      const res = await axios.get(`${api}/api/smartdashboard`);
      const data = res.data?.data[0] as SmartDashboardData;
      setDashboardData(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load Smart Dashboard ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <section className="max-w-full p-6 py-20 bg-slate-50 rounded-xl">
        <div className="max-w-4xl mx-auto">
          <Skeleton className="h-8 w-64 mx-auto mb-6" />
          <Skeleton className="h-4 w-96 mx-auto mb-10" />
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-20 w-full rounded-lg" />
              ))}
            </div>
            <Skeleton className="h-[400px] w-full rounded-lg" />
          </div>
        </div>
      </section>
    );
  }

  if (!dashboardData) return <p className="text-center">No data available</p>;

  return (
    <section className="max-w-full px-4 md:px-10 lg:px-20 py-16 bg-slate-50 rounded-xl">
      {/* Header */}
      <header className="text-center mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
          <span className="text-[#DB5616]">
            {dashboardData.title.slice(0, Math.ceil(dashboardData.title.length / 2))}
          </span>
          <span className="text-slate-900">
            {dashboardData.title.slice(Math.ceil(dashboardData.title.length / 2))}
          </span>
        </h2>
        <p className="text-[18px] sm:text-[20px] text-slate-600 max-w-3xl mx-auto">
          {dashboardData.description}
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-10 items-stretch">
        
       
{/* LEFT LIST – Perfect Centered Timeline + Proper Spacing */}
<div className="relative grid grid-cols-[40px_1fr] gap-4">

  {/* Vertical Timeline (Center aligned to dots) */}
  <div className="absolute left-[20px] top-0 bottom-0 border-l-2 border-dashed border-gray-400"></div>

  {dashboardData.contents.map((feature, index) => {
    const isActive = activeIndex === index;

    return (
      <div
        key={index}
        onClick={() => setActiveIndex(index)}
        className="col-span-2 flex gap-4 cursor-pointer items-start relative"
      >
        {/* Dot — perfectly centered on line */}
        <span
          className={`
            h-4 w-4 rounded-full border-[3px]
            absolute left-[20px] top-10 -translate-x-1/2
            transition-all duration-300
            ${isActive ? "bg-[#DB5616] border-[#DB5616]" : "bg-white border-gray-400"}
          `}
        />

        {/* Feature Card */}
        <div
          className={`
            ml-10 w-full p-2 rounded-lg transition-all duration-300 border shadow-sm
            ${isActive ? "border-[#DB5616] bg-[#FFF6F2]" : "border-gray-300 bg-white hover:bg-gray-50"}
          `}
        >
          <h3 className="font-semibold text-[16px] text-slate-800">
            {feature.title}
          </h3>
          <p className="text-slate-600 text-[14px] mt-1 leading-relaxed">
            {feature.description}
          </p>
        </div>
      </div>
    );
  })}
</div>



        {/* RIGHT: Image Box */}
<div className="w-full flex justify-center items-center min-w-0">
  <div className="w-full aspect-video relative">
    <Image
      src={dashboardData.contents[activeIndex].image}
      alt={dashboardData.contents[activeIndex].title}
      fill
      className="object-contain rounded-xl"
    />
  </div>
</div>



      </div>
    </section>
  );
}
