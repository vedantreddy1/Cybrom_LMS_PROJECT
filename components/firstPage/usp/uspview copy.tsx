"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { USPSection } from "@/types/usp";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function USPDisplay() {
  const [data, setData] = useState<USPSection | null>(null);
  const [loading, setLoading] = useState(true);
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/firstpage/usp");
        const json = await res.json();
        if (res.ok && Array.isArray(json) && json.length > 0) {
          setData(json[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading)
    return (
      <div className="w-full flex justify-center items-center h-[500px]">
        <div className="w-3/4 h-64 bg-gray-700 animate-pulse rounded-lg" />
      </div>
    );

  if (!data) return null;

  const cards =
    data.usps.length > 0
      ? data.usps
      : [
          {
            title: "Coming Soon",
            content: "Content not available",
            icon: "/placeholder.png",
            bgColor: "#ddd",
          },
        ];

  return (
    <div className="flex flex-col lg:flex-row bg-[#2A2A46] rounded-lg overflow-hidden p-4 m-4">
      {/* Left Section */}
      <div className="lg:w-1/3 flex flex-col justify-center pr-4 space-y-4 mb-4 lg:mb-0">
        <p className="text-white text-lg font-medium">{data.name}</p>
        <h2 className="text-3xl text-white font-bold">{data.heading}</h2>
        <div className="flex gap-3 pt-4">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="bg-gray-200 hover:bg-gray-300 text-black w-10 h-10 rounded-full flex justify-center items-center"
          >
            ◀
          </button>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="bg-gray-200 hover:bg-gray-300 text-black w-10 h-10 rounded-full flex justify-center items-center"
          >
            ▶
          </button>
        </div>
      </div>

      {/* Right Section */}
      <div className="lg:w-2/3 relative overflow-hidden">
        {/* Left fade overlay */}
        <div
          className="absolute left-0 top-0 bottom-0 w-16 pointer-events-none z-10"
          style={{ background: "linear-gradient(to right, #2A2A46, transparent)" }}
        ></div>

        {/* Right fade overlay */}
        <div
          className="absolute right-0 top-0 bottom-0 w-16 pointer-events-none z-10"
          style={{ background: "linear-gradient(to left, #2A2A46, transparent)" }}
        ></div>

        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          spaceBetween={16}
          slidesPerGroup={1}
          loop={true}
          breakpoints={{
            320: { slidesPerView: 1.1 },
            480: { slidesPerView: 1.3 },
            640: { slidesPerView: 1.5 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2.2 },
            1280: { slidesPerView: 2.5 },
          }}
        >
          {cards.map((card, i) => (
            <SwiperSlide key={i}>
              <div
                className="flex flex-col items-center justify-center rounded-lg shadow-lg p-4 text-center min-h-[280px] sm:min-h-[320px] md:min-h-[360px]"
                style={{ backgroundColor: card.bgColor }}
              >
                {card.icon && (
                  <Image
                    src={card.icon}
                    alt={card.title}
                    width={200}
                    height={200}
                    className="rounded-full mb-4"
                  />
                )}
                <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
                <p className="text-sm">{card.content}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}