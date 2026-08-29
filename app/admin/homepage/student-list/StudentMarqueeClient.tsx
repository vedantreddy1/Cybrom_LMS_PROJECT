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

  // Responsive flags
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

  //  Responsive wave pattern
  // const sizePattern = isMobile
  //   ? [150, 120, 100, 120, 150]
  //   : isTablet
  //     ? [220, 180, 150, 180, 220]
  //     : [360, 360, 360, 360, 360];

  // const sizePattern = isMobile
  //   ? [170, 130, 150, 120, 160]
  //   : isTablet
  //     ? [260, 220, 280, 230, 250]
  //     : [470, 380, 520, 400, 460];

  // const offsetPattern = isMobile
  //   ? [-10, 10, 25, 10, -10]
  //   : isTablet
  //   ? [-20, 15, 40, 15, -20]
  //   : [-30, 20, 60, 20, -30];

  // const offsetPattern = [0, 0, 0, 0, 0];

  // const offsetPattern = isMobile
  //   ? [-10, 8, -15, 10, -8]
  //   : isTablet
  //     ? [-18, 14, -24, 18, -12]
  //     : [-30, 18, -42, 26, -18];

  // 🔁 Duplicate for seamless scroll
  // const imagesForScroll = [
  //   ...testimonialDoc.images,
  //   ...testimonialDoc.images,
  //   ...testimonialDoc.images,
  // ];
  const firstHalf = testimonialDoc.images.filter((_, i) => i % 2 === 0);
  const secondHalf = testimonialDoc.images.filter((_, i) => i % 2 !== 0);

  const topImages = [...firstHalf, ...firstHalf, ...firstHalf];
  const bottomImages = [...secondHalf, ...secondHalf, ...secondHalf];
  const CARD_WIDTH = isMobile ? 230 : isTablet ? 250 : 300;

  const CARD_HEIGHT = isMobile ? 160 : isTablet ? 180 : 200;
  function Card({
    img,
    width,
    height,
  }: {
    img: ImageItem;
    width: number;
    height: number;
  }) {
    return (
      <div
        className="card group relative flex-shrink-0 mx-5"
        style={{
          width,
          height,
        }}
      >
        <div
          className="absolute -inset-2 rounded-[34px] bg-gradient-to-r
from-cyan-400/20
via-blue-500/15
to-purple-500/20 blur-2xl opacity-0 transition-all duration-700 group-hover:opacity-100"
        />

        {/* Outer Frame */}
        {/* <div className="absolute inset-0 rounded-[32px] border border-white/20 bg-gradient-to-b from-white/10 to-white/5" />
         */}
        <div className="absolute inset-0 rounded-[34px] p-[1.5px] bg-gradient-to-br from-cyan-300/60 via-white/20 to-blue-500/40">
          <div className="h-full w-full rounded-[32px] bg-[#091A36]/60 backdrop-blur-xl" />
        </div>
        <div
          className="
relative
h-full
overflow-hidden
rounded-[28px]
border
border-white/20
bg-white/[0.04]
backdrop-blur-xl

transition-all
duration-500

group-hover:scale-[1.04]
group-hover:-translate-y-3
group-hover:border-cyan-400/50

"
        >
          <div
            className="
absolute
-translate-x-full
top-0
left-0
w-2/3
h-full
rotate-12
bg-gradient-to-r
from-transparent
via-white/40
to-transparent
group-hover:translate-x-[300%]
transition-transform
duration-1400
"
          />
          <Image
            src={img.url}
            alt=""
            fill
            className="object-cover transition duration-700 group-hover:scale-108
group-hover:brightness-105
group-hover:contrast-105
group-hover:saturate-125"
          />
          <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,.35)] rounded-[28px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

          <div className="absolute bottom-5 left-5">
            {/* <h3 className="font-bold text-white">Cybrom Campus</h3>

          <p className="text-cyan-300 text-sm">Modern Learning Environment</p> */}
          </div>
        </div>
      </div>
    );
  }
  return (
    // <section className="py-12 overflow-hidden relative">
    <section className="relative overflow-hidden py-4 md:py-16 bg-gradient-to-br from-[#06142B] via-[#0B1E4D] to-[#08101F]">
      {/* Glow */}
      <div
        className="
absolute
-inset-4
rounded-[40px]
blur-3xl
opacity-0
transition-all
duration-700
group-hover:opacity-100
bg-gradient-to-r
from-cyan-400/25
via-blue-200/15
to-purple-200/20
"
      />

      <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-cyan-400/15 blur-[140px]" />

      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* <div className="text-center mb-10"> */}
      <div className="relative z-10 text-center mb-5">
        <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm tracking-widest uppercase text-cyan-300">
          Campus Tour
        </span>

        <h2 className="mt-3 text-4xl font-extrabold bg-gradient-to-r from-white via-cyan-300 to-blue-400 bg-clip-text text-transparent">
          Our Infrastructure
        </h2>

        <div className="mx-auto mt-4 h-1 w-32 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />

        <p className="mx-auto mt-4  max-w-2xl text-base  text-slate-300">
          Explore the modern classrooms, innovation labs and learning spaces
          where future IT professionals build their careers.
        </p>

        {/* <h2 className="text-3xl md:text-4xl font-bold">Our Infrastructure</h2> */}
        <p className="text-gray-500 mt-2 text-sm md:text-sm">
          A glimpse of our modern facilities and campus environment
        </p>
      </div>

      <div className="marquee">
        <div className="track">
          <div
            className="
absolute
top-0
left-8
right-8
h-px
bg-gradient-to-r
from-transparent

to-transparent
z-30
"
          />
          {topImages.map((img, index) => (
            <Card
              key={`top-${img._id}-${index}`}
              img={img}
              width={CARD_WIDTH}
              height={CARD_HEIGHT}
            />
          ))}
        </div>
      </div>

      {/* Bottom Row */}
      <div className="marquee reverse">
        <div
          className="
absolute
top-0
left-8
right-8
h-px
bg-gradient-to-r
from-transparent

to-transparent
z-30
"
        />
        <div className="trackReverse">
          {bottomImages.map((img, index) => (
            <Card
              key={`bottom-${img._id}-${index}`}
              img={img}
              width={CARD_WIDTH}
              height={CARD_HEIGHT}
            />
          ))}
        </div>
      </div>

      {/* <style jsx>{`
        .marquee {
          position: relative;
          overflow: hidden;
          white-space: nowrap;
          width: 100%;
          height: 260px;
          display: flex;
          align-items: center;
        }
        .marquee {
          mask-image: linear-gradient(
            90deg,
            transparent,
            black 8%,
            black 92%,
            transparent
          );
        }
        @media (min-width: 480px) {
          .marquee {
            height: 290px;
          }
        }

        @media (min-width: 1024px) {
          .marquee {
            height: 620px;
          }
        }

        .track {
          display: flex;
          width: max-content;
          align-items: center;
          animation: marquee-scroll 85s linear infinite;
        }

        .marquee:hover .track {
          animation-play-state: paused;
        }

        @keyframes marquee-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        @keyframes float {
          0% {
            transform: translateY(0px);
          }

          50% {
            transform: translateY(-12px);
          }

          100% {
            transform: translateY(0px);
          }
        }
      `}</style> */}
      <style>{`
    .marquee{
position:relative;
overflow:hidden;
display:flex;
align-items:center;
padding:18px 0;
mask-image:linear-gradient(
90deg,
transparent,
black 8%,
black 92%,
transparent
);
}

    .track {
      display: flex;
      gap: 28px;
      width: max-content;
      animation: scrollLeft 45s linear infinite;
    }

    .trackReverse {
      display: flex;
      gap: 28px;
      width: max-content;
      animation: scrollRight 45s linear infinite;
    }

    .marquee:hover .track,
    .marquee:hover .trackReverse {
      animation-play-state: paused;
    }

    @keyframes scrollLeft {
      from {
        transform: translateX(0);
      }
      to {
        transform: translateX(-33.333%);
      }
    }

    @keyframes scrollRight {
      from {
        transform: translateX(-33.333%);
      }
      to {
        transform: translateX(0);
      }
    }

    @media (max-width: 768px) {
      .track,
      .trackReverse {
        gap: 18px;
      }
    }
      .card{
    transform-style:preserve-3d;
    transition:.6s;
}

.card:hover{
    transform:
        perspective(1200px)
        rotateX(5deg)
        rotateY(-5deg)
        translateY(-10px);
}
        .card::before{

content:"";

position:absolute;

inset:10px;

border-radius:30px;

background:rgba(255,255,255,.04);

z-index:-1;

transform:translateY(12px);

filter:blur(18px);

}

  `}</style>
    </section>
  );
}
