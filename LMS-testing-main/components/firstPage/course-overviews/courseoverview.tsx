"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Grid } from "@/components/Grid";

interface CourseItem {
  heading: string;
  content: string;
  imageUrl: string;
}

interface CourseOverview {
  _id: string;
  slug: string;
  title: string;
  subHeading: string;
  items: CourseItem[];
}

interface CourseOverviewProps {
  slug: string;
}

export default function CourseOverview({ slug }: CourseOverviewProps) {


  if (slug.toLowerCase() === "bca") {
    return null;
  }
  const [data, setData] = useState<CourseOverview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/firstpage/course-overview?slug=${slug}`);
        const json = await res.json();

        if (Array.isArray(json)) {
          const matched = json.find((item) => item.slug === slug);
          setData(matched || null);
        } else if (json && json.slug === slug) {
          setData(json);
        } else {
          setData(null);
        }
      } catch (err) {
        console.error("Error fetching course data:", err);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug]);

  if (loading) {
    return (
      <section className="py-12 bg-gray-50 w-full">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <Skeleton className="w-64 h-8 mx-auto mb-2" />
          <Skeleton className="w-96 h-4 mx-auto mb-10" />
          <div className="grid grid-cols-3 gap-6 w-full">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="relative overflow-hidden rounded-2xl shadow-lg w-full">
                <Skeleton className="h-64 w-full" />
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!data) return null;

  return (
    <section className="my-48  w-full">
      <div className="w-full px-4 sm:px-6 lg:px-8 mx-auto">
       <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center">
  <span className="text-[#DB5616]">
    {data?.title?.slice(0, Math.ceil(data?.title?.length / 2))}
  </span>
  <span className="text-black">
    {data?.title?.slice(Math.ceil(data?.title?.length / 2))}
  </span>
</h2>

        <p className=" text-[24px] mb-10 text-center">{data.subHeading}</p>

        {/* Grid with exactly 3 cards per row, responsive without scroll */}
        <div
          className="grid gap-6 w-full"
          style={{
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))"
          }}
        >
          {data.items?.map((item, idx) => (
            <Card key={idx} className="relative overflow-hidden rounded-2xl shadow-lg group w-full">
              {/* Background image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url(${item.imageUrl})` }}
              />
              {/* Overlay */}
              <Grid size={20} />
              <div className="absolute inset-0 bg-black/10" />

              {/* Card content */}
              <CardContent className="relative z-10 flex flex-col items-start text-left h-64 sm:h-64 md:h-72 lg:h-80 text-white p-4 sm:p-4 md:p-6">
                <h3 className="text-lg sm:text-xl md:text-xl lg:text-2xl font-semibold mb-2 sm:mb-3 md:mb-4">{item.heading}</h3>
                <p className="text-sm sm:text-sm md:text-base opacity-90">{item.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
