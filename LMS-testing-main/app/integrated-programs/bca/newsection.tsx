"use client";

import Image from "next/image";

export default function CareerSection() {
  return (
    <section className="relative w-full bg-black text-white overflow-hidden">
<h1 className="text-[48px] md:text-[64px] font-bold text-center mt-0 pt-3">
  Who Can Apply?
</h1>


      {/* ================= TOP THREE CARDS ================= */}
      <div className="relative z-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6 pt-20 md:h-[780px] md:-mb-64">
        {topCards.map((card) => (
          <div
            key={card.title}
            className={`relative rounded-t-full overflow-hidden shadow-2xl ${card.bg}`}
          >
            {/* blob */}
            <div className="absolute inset-0">
              <div className="absolute -top-24 -left-24 w-[120%] h-[120%] rounded-full bg-white/20 blur-2xl opacity-30" />
            </div>

            {/* content */}
            <div className="relative z-10 p-10 md:p-16 text-center">
              <h3 className="text-2xl font-semibold mb-6">
                {card.title}
              </h3>

              <p className="text-sm text-white/90 leading-relaxed">
                {card.desc}
              </p>

              <ul className="mt-6 text-sm text-white/70 space-y-2">
                <li>• Industry aligned curriculum</li>
                <li>• Live mentor guidance</li>
                <li>• Career & placement support</li>
                <li>• Hands-on projects</li>
              </ul>
            </div>

            {/* image */}
            <div className="relative z-10 h-[240px] md:h-[320px] flex items-end justify-center">
              <Image
                src={card.image}
                alt={card.title}
                width={260}
                height={340}
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </div>

      {/* ================= BACKGROUND IMAGE ================= */}
      <div className="relative z-10 w-full h-[650px] sm:h-[900px] md:h-[1800px]">
        <Image
          src="/images/newtest/bb_ambitios_img.png"
          alt="Career Growth"
          fill
          className="object-contain"
        />
      </div>

      {/* ================= CAREER PATHS ================= */}
      <div className="relative z-20 max-w-7xl mx-auto mt-24 px-6">
        <h2 className="text-4xl font-semibold text-center mb-16">
          Career Paths
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {careerPaths.map((item) => (
            <div
              key={item.label}
              className={`flex flex-col items-center justify-center gap-4 p-6 rounded-xl text-center shadow-lg
              ${item.active ? "bg-blue-600 text-white" : "bg-yellow-400 text-black"}`}
            >
              <Image src={item.icon} alt={item.label} width={48} height={48} />
              <p className="font-medium text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ================= CURVED FEATURE LINE ================= */}
      <div className="relative z-20 max-w-full mx-auto mt-32 px-6 pb-32">
        <h2 className="text-3xl text-center mb-24">
          What makes us different than others?
        </h2>

        {/* desktop (unchanged) */}
        <div className="relative hidden md:block w-full h-[260px]">
          <svg
            viewBox="0 0 1000 260"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
          >
            <path
              d="M0 80 Q500 280 1000 80"
              stroke="#6B7280"
              strokeWidth="2"
              strokeDasharray="8 8"
              fill="none"
            />
          </svg>

          {features.map((feature, index) => (
            <div
              key={feature.label}
              className="absolute"
              style={{
                left: `${iconPositions[index].x}%`,
                top: `${iconPositions[index].y}px`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <FeatureIcon feature={feature} />
            </div>
          ))}
        </div>

        {/* mobile (stack only, same card style) */}
        <div className="md:hidden flex flex-col items-center gap-12">
          {features.map((feature) => (
            <FeatureIcon key={feature.label} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= ICON ================= */

function FeatureIcon({ feature }: any) {
  return (
    <div className="flex flex-col items-center text-center max-w-[160px]">
      <div className="w-20 h-20 rounded-full bg-yellow-400 flex items-center justify-center shadow-xl">
        <Image src={feature.icon} alt={feature.label} width={32} height={32} />
      </div>

      <p className="mt-3 text-sm text-yellow-400 font-semibold">
        {feature.label}
      </p>

      <span className="text-xs text-gray-400">
        {feature.desc}
      </span>
    </div>
  );
}

/* ================= DATA ================= */

const iconPositions = [
  { x: 10, y: 140 },
  { x: 35, y: 200 },
  { x: 65, y: 200 },
  { x: 90, y: 140 },
];

const topCards = [
  {
    title: "Working Professionals",
    desc: "For professionals striving to advance their careers with flexibility and relevance.",
    image: "/images/newtest/who_thumbgirl1-1.webp",
    bg: "bg-gradient-to-b from-[#2E4C7A] via-[#1E3558] to-[#0B1C33]",
  },
  {
    title: "Aspiring Entrepreneurs",
    desc: "Build or grow ventures with strategic knowledge, leadership, and confidence.",
    image: "/images/newtest/who_thumbgirl2-1.webp",
    bg: "bg-gradient-to-b from-[#C40000] via-[#8B0000] to-[#4A0000]",
  },
  {
    title: "Recent Graduates",
    desc: "Bridge academic learning with real-world skills to launch your career.",
    image: "/images/newtest/who_thumbgirl2-1.webp",
    bg: "bg-gradient-to-b from-[#1E90FF] via-[#1565C0] to-[#0D2B4F]",
  },
];

const careerPaths = [
  { label: "Data Scientist", icon: "/images/newtest/Data-Scientist.webp" },
  { label: "Network Admin", icon: "/images/newtest/Data-Scientist.webp" },
  { label: "System Admin", icon: "/images/newtest/Data-Scientist.webp" },
  { label: "System Analyst", icon: "/images/newtest/Data-Scientist.webp" },
  { label: "Computing Pro", icon: "/images/newtest/Data-Scientist.webp", active: true },
  { label: "Tech Support", icon: "/images/newtest/Data-Scientist.webp" },
];

const features = [
  {
    label: "Mentorship",
    desc: "Top qualified professors from leading institutes",
    icon: "/images/newtest/Data-Scientist.webp",
  },
  {
    label: "Placement",
    desc: "100% placement assistance",
    icon: "/images/newtest/Data-Scientist.webp",
  },
  {
    label: "Exposure",
    desc: "Industry exposure & real-world projects",
    icon: "/images/newtest/Data-Scientist.webp",
  },
  {
    label: "Entrepreneurship",
    desc: "Sessions with startup founders",
    icon: "/images/newtest/Data-Scientist.webp",
  },
];
