// components/homePage/NewsCarouselClient.tsx
"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function NewsCarouselClient({ news }: { news: any[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  const scrollPrev = React.useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="relative w-full py-10 bg-gradient-to-b from-background to-muted">
      <h2 className="text-center text-2xl md:text-3xl font-bold mb-8">
        In The Headlines
      </h2>

      <div className="relative mx-4 md:mx-12">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4 p-2">
            {news.map((item: any, i: number) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="
                  min-w-[55%]      /* mobile → 2 small cards visible */
                  sm:min-w-[40%] 
                  md:min-w-[28%] 
                  lg:min-w-[22%]
                  xl:min-w-[18%]
                  flex-shrink-0
                "
              >
                <Card
                  className="rounded-xl overflow-hidden border shadow hover:shadow-xl cursor-pointer bg-background"
                  onClick={() => window.open(item.url, "_blank")}
                >
                  <CardContent className="p-0">
                    {/* Image no crop + fixed height */}
                    <div className="relative w-full h-44 sm:h-48 md:h-56 bg-black">
                      <Image
                        src={item.image}
                        alt="news"
                        fill
                        className="object-contain bg-black"
                        sizes="100vw"
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Prev */}
      <Button
        size="icon"
        onClick={scrollPrev}
        className="absolute top-1/2 -translate-y-1/2 left-2 md:left-6 z-30 
        rounded-full bg-blue-500 text-white shadow-xl"
      >
        <ChevronLeft className="h-8 w-8" />
      </Button>

      {/* Next */}
      <Button
        size="icon"
        onClick={scrollNext}
        className="absolute top-1/2 -translate-y-1/2 right-2 md:right-6 z-30 
        rounded-full bg-blue-500 text-white shadow-xl"
      >
        <ChevronRight className="h-8 w-8" />
      </Button>
    </section>
  );
}
