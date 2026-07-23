"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

type CTAButton = {
  text: string;
  link: string;
  style?: string;
};

type CTA = {
  _id: string;
  title: string;
  tagline?: string;
  description?: string;
  images?: string[];
  button?: CTAButton;
  bgColor?: string; // ✅ background color
};

export default function CtaSections() {
  const [ctas, setCtas] = useState<CTA[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCTAs = async () => {
      try {
        const res = await fetch("/api/firstpage/cta");
        if (!res.ok) throw new Error("Failed to load");
        const data = await res.json();
        setCtas(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCTAs();
  }, []);

  if (loading) {
    return (
      <div className="grid gap-6 p-6">
        {Array.from({ length: 2 }).map((_, i) => (
          <Card
            key={i}
            className="flex flex-col md:flex-row-reverse items-center gap-6 p-4 md:p-6 shadow-lg"
          >
            <div className="relative w-full md:w-[70%] h-64 md:h-80 flex-shrink-0">
              <Skeleton className="w-full h-full rounded-lg" />
            </div>

            <CardContent className="flex-1 md:w-[30%] text-center md:text-left space-y-4">
              <CardHeader className="p-0 space-y-2">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-28" />
              </CardHeader>
              <Skeleton className="h-10 w-28 rounded-md" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }
  if (!ctas.length) return null;

  return (
    <div className="grid gap-6 m-6">
      {ctas.map((cta) => (
        <Card
          key={cta._id}
          className="flex flex-col md:flex-row-reverse items-center gap-6 p-4 md:p-6 shadow-lg hover:shadow-xl transition"
          style={{ backgroundColor: cta.bgColor || "#ffffff" }} // ✅ apply bgColor
        >
          {cta.images && cta.images.length > 0 && (
            <div className="relative w-full md:w-[70%] h-64 md:h-80 flex-shrink-0">
              <Image
                src={cta.images[0]}
                alt={cta.title}
                fill
                className="object-cover rounded-lg"
              />
            </div>
          )}

          <CardContent className="flex-1 md:w-[30%] text-center md:text-left">
            <CardHeader className="p-0">
              <h2 className="text-2xl font-bold text-white">{cta.title}</h2>
              {cta.tagline && <p className="text-white mt-1">{cta.tagline}</p>}
            </CardHeader>
            {cta.button && (
              <Link href={cta.button.link}>
                <Button  className="mt-4 bg-[#DB5616]  text-white">
                  {cta.button.text}
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
