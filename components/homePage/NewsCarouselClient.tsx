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

  const [mounted, setMounted] = React.useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  const scrollPrev = React.useCallback(
    () => emblaApi?.scrollPrev(),
    [emblaApi],
  );
  const scrollNext = React.useCallback(
    () => emblaApi?.scrollNext(),
    [emblaApi],
  );

const [particles, setParticles] = React.useState<
  {
    size: number;
    left: number;
    top: number;
    delay: number;
    duration: number;
  }[]
>([]);
React.useEffect(()=>{setMounted(true)},[])
React.useEffect(() => {
  setParticles(
    Array.from({ length: 38 }, () => ({
      size: Math.random() * 4 + 2,
      left: Math.random() * 100,
      top: Math.random() * 35,
      delay: Math.random() * 5,
      duration: 4 + Math.random() * 4,
    })),
  );
}, []);
  return (
    <section
      className="
relative
overflow-hidden
py-16

bg-[linear-gradient(180deg,#FAFBFE_0%,#F1F6FD_30%,#E7F0FA_65%,#DCE8F6_100%)]
"
    >
      {/* <div
        className="
absolute
-top-0
-left-20
h-[500px]
w-[500px]
rounded-full
bg-orange-400/40
blur-[180px]
"
      /> */}

      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-orange-400/10 blur-3xl" />
      {/* Left Glow */}
      <div
        className="
absolute
top-0
-left-24
z-0
h-[650px]
w-[650px]
rounded-full
bg-orange-400/30
blur-[180px]
"
      />

      {/* Right Glow */}
      <div
        className="
absolute
top-10
-right-24
z-0
h-[650px]
w-[650px]
rounded-full
bg-cyan-400/20
blur-[180px]
"
      />

      {/* Center Glow */}
      <div
        className="
absolute
left-1/2
top-16
z-0
h-[380px]
w-[760px]
-translate-x-1/2
rounded-full
bg-gradient-to-r
from-orange-300/20
via-yellow-200/15
to-orange-300/20
blur-[190px]
"
      />
      {/* <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-red-400/10 blur-3xl" /> */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px,#000 1px,transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      {mounted &&
        particles.map((p, i) => (
          <div
            key={i}
            className="absolute z-10 pointer-events-none"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              animation: `pulse ${p.duration}s ease-in-out ${p.delay}s infinite`,
            }}
          >
            <div
              style={{
                width: p.size,
                height: p.size,
              }}
              className="
rounded-full
bg-yellow-300
shadow-[0_0_8px_rgba(255,220,120,.9)]
"
            />

            {i % 8 === 0 && (
              <div
                className="
absolute
-left-1
-top-1
text-yellow-300
text-xs
opacity-80
"
              >
                ✦
              </div>
            )}
          </div>
        ))}

      {/* <h2 className="text-center text-2xl md:text-3xl font-bold mb-8">
        In The Headlines
      </h2> */}

      <div className="relative z-20 text-center">
        {/* <div
          className="
absolute
left-1/2
top-20
z-0
h-[420px]
w-[720px]
-translate-x-1/2
rounded-full
bg-gradient-to-r
from-orange-300/20
via-red-300/10
to-yellow-300/20
blur-[150px]
"
        /> */}
        {/* <div
          className="
absolute
top-10
left-0
z-0
h-[450px]
w-[450px]
rounded-full
bg-orange-400/30
blur-[170px]
"
        /> */}
        <span className="inline-flex  items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-orange-600">
          📰 FEATURED IN
        </span>
        {/* <div
          className="
absolute
left-1/2
top-24
-translate-x-1/2

h-[420px]
w-[650px]

rounded-full

bg-gradient-to-r
from-orange-400/20
via-orange-300/10
to-yellow-300/20

blur-[140px]
"
        /> */}
        <h2 className="mt-6 text-2xl sm:text-5xl lg:text-6xl md:text-6xl font-black leading-tight">
          Making
          <span className="block bg-gradient-to-r from-orange-500 via-red-500 to-orange-400 bg-clip-text text-transparent">
            Headlines
          </span>
        </h2>

        <p className="mt-5 text-base text-slate-800 max-w-2xl mx-auto leading-8">
          Recognized by India's leading newspapers and media for transforming
          thousands of careers.
        </p>
      </div>

      <div className="relative mx-4 md:mx-12 z-20">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6 p-2">
            {news.map((item: any, i: number) => (
              <motion.div
                key={i}
                whileHover={{
                  y: -10,
                  rotate: -1,
                  scale: 1.03,
                }}
                transition={{ type: "spring", stiffness: 200 }}
                className="
                  min-w-[55%]      /* mobile → 2 small cards visible */
                  sm:min-w-[40%] 
                  md:min-w-[28%] 
                 lg:min-w-[20%]
xl:min-w-[16%]
                  flex-shrink-0
                "
              >
                <Card
                  className="
group
relative
overflow-hidden
rounded-[30px]

bg-gradient-to-br
from-[#4b4b4b]
via-[#1e1e1e]
to-[#080808]

p-[10px]

border
border-[#5b5b5b]

shadow-[0_20px_60px_rgba(0,0,0,.22)]

transition-all
duration-500
z-10

hover:border-orange-400
hover:shadow-[0_30px_80px_rgba(249,115,22,.25)]
"
                  onClick={() => window.open(item.url, "_blank")}
                >
                  <div
                    className="
absolute
inset-[8px]
rounded-[22px]
border
border-white/10
pointer-events-none
"
                  />
                  <CardContent className="p-0">
                    {/* Image no crop + fixed height */}
                    <div
                      className="relative object-contain w-full h-44 sm:h-48 md:h-56 bg-gradient-to-br
from-slate-100
to-white"
                    >
                      <Image
                        src={item.image}
                        alt="news"
                        fill
                        className="object-contain bg-gradient-to-br
from-slate-100
to-white"
                        sizes="100vw"
                      />
                    </div>
                  </CardContent>
                  <div className="absolute left-4 top-4">
                    <span
                      className="
absolute
top-4
left-4
rounded-full

backdrop-blur-xl

border
border-white/30
bg-orange-500

px-3
py-1
text-[10px]
font-semibold
tracking-widest
uppercase
text-white
shadow-lg
z-10
"
                    >
                      Featured
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Prev */}

        <Button
          size="icon"
          onClick={scrollPrev}
          className="
  absolute
  left-4
  top-1/2
  -translate-y-1/2
  z-30
  h-12
  w-12
  rounded-full

 bg-white/90

border

border-white

shadow-xl

before:absolute
before:inset-0
before:rounded-full
before:bg-gradient-to-b
before:from-white/40
before:to-transparent
  backdrop-blur-xl

  text-slate-800



  transition-all
  duration-300

  hover:scale-110
  hover:-translate-y-1
  hover:bg-orange-500
  hover:text-white
  hover:border-orange-500
  hover:shadow-[0_20px_50px_rgba(249,115,22,.35)]
"
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>

        {/* Next */}
        <Button
          size="icon"
          onClick={scrollNext}
          className="
    absolute
    right-0
     top-1/2
    -translate-y-1/2
    z-30
    h-12
    w-12
    rounded-full

  border
  border-white/70
shadow-xl

before:absolute
before:inset-0
before:rounded-full
before:bg-gradient-to-b
before:from-white/40
before:to-transparent
  bg-white/80
  backdrop-blur-xl

  text-slate-800

 

  transition-all
  duration-300

  hover:scale-110
  hover:-translate-y-1
  hover:bg-orange-500
  hover:text-white
  hover:border-orange-500
  hover:shadow-[0_20px_50px_rgba(249,115,22,.35)]
"
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      </div>
    </section>
  );
}
