"use client";

import { Card, CardContent } from "@/components/ui/card";
import { RetroGrid } from "@/components/magicui/retro-grid";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import Image from "next/image";
import { Marquee } from "@/components/magicui/marquee";

interface Testimonial {
  _id: string;
  slug: string;
  branch?: string;
  bgcolor?: string;
  image?: string;
  logo?: string;
  createdAt?: string;
  updatedAt?: string;
  name?: string;
}



export default function TestimonialUi() {
  const [testimonialDocs, setTestimonialDocs] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [editTitle, setEditTitle] = useState("");
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${api}/api/testimonialitem`);
      const data: Testimonial[] = response.data?.data || [];
      // const filteredData = data.filter((item) => item.slug === slug);
      setTestimonialDocs(data);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to load testimonials ❌");
    } finally {
      setLoading(false);
    }
  };

  const loadTestimonial = async () => {
    try {
      const response = await axios.get(`${api}/api/testimonial`);
      setEditTitle(response.data.data?.[0]?.title || "");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to load testimonial ❌");
    }
  };

  useEffect(() => {
    loadData();
    loadTestimonial();
  }, []);

return (
  <>
    {testimonialDocs.length > 0 ? (
      <section className="relative max-w-screen overflow-hidden flex flex-col bg-slate-100">
        {/* Title at the top */}
        {editTitle && (
          <div className="w-full text-center pt-6">
            <h2 className="font-bold text-2xl md:text-3xl">
              <span className="text-[#DB5616]">
                {editTitle.split(" ").slice(0, 2).join(" ")}
              </span>{" "}
              {editTitle.split(" ").slice(2).join(" ")}
            </h2>
          </div>
        )}

        {/* Top retro design */}
        {!loading && testimonialDocs.length > 0 && (
          <div className="relative h-[150px] sm:h-[180px] w-full rotate-180 overflow-hidden">
            <RetroGrid speed={10} opacity={0.6} className="absolute inset-0" />
          </div>
        )}

        {/* Testimonial cards */}
        <div className="relative max-w-full -mt-20 z-10 h-60">
          <div className="absolute inset-0 pointer-events-none z-20 shadow-[inset_80px_0_40px_-20px_rgba(255,255,255,1),inset_-80px_0_40px_-20px_rgba(255,255,255,1)]" />
          {!loading && testimonialDocs.length > 0 && (
            <Marquee className="gap-6 p-4 h-80">
              {testimonialDocs.map((item, index) => (
                <Card
                  key={index}
                  className="relative flex flex-col items-center justify-center w-64 h-56 mt-10 rounded-2xl shadow-md hover:shadow-lg transition border bg-white"
                >
                  {/* Avatar */}
                  <div
                    className="absolute z-20 overflow-hidden h-26 w-26 -top-12 left-1/2 -translate-x-1/2 rounded-full border-4 border-white shadow-lg flex items-center justify-center"
                    style={{ backgroundColor: item.bgcolor || "#f3f3f3" }}
                  >
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.slug}
                        width={120}
                        height={120}
                        className="object-cover pt-7 rounded-full"
                      />
                    )}
                  </div>

                  <CardContent className="mt-14 flex flex-col items-center text-center">
                    {/* Name */}
                    <p className="text-lg font-bold text-gray-800">
                      {item.name || "Unknown"}
                    </p>

                    {/* Logo */}
                    {item.logo && (
                      <div className="w-40 h-20 flex items-center justify-center mt-2">
                        <Image
                          src={item.logo}
                          alt={`${item.slug} logo`}
                          width={140}
                          height={140}
                          className="object-contain"
                        />
                      </div>
                    )}

                    {/* Branch */}
                    {item.branch && (
                      <p className="text-lg text-semibold mt-2">{item.branch}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </Marquee>
          )}
        </div>

        {/* Bottom retro design */}
        {!loading && testimonialDocs.length > 0 && (
          <div className="h-[150px] w-full overflow-hidden">
            <RetroGrid speed={10} opacity={0.7} className="absolute inset-0" />
          </div>
        )}
      </section>
    ) : null}
  </>
);

}
