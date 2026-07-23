




import React from "react";
import { useId } from "react";

export function FeaturesSectionDemo() {
  return (
    <div className="py-20 lg:py-40 m-3 bg-white dark:bg-black transition-colors duration-300">
      <section className="relative z-10 max-w-6xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold text-[#DB5616] font-montserrat tracking-wide">
          Full Stack Dev Course Overview
        </h1>

        <h2 className="mt-6 text-3xl font-bold text-black dark:text-white font-montserrat tracking-wide">
          Unlock a High-Growth Career in the World of Digital Security
        </h2>

        <p className="mt-6 text-black dark:text-neutral-300 text-xl font-normal font-['Montserrat'] leading-loose tracking-tight">
          We go beyond theoretical training. You’ll work on live industry projects,
          get mentorship from experts, and receive personalized placement support to
          help you transition into high-impact roles. Whether you aim to become an
          Ethical Hacker, SOC Analyst, or a Cloud Security Engineer, our goal is to
          make you job-ready from day one.
        </p>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-4 max-w-6xl mx-auto px-4">
        {grid.map((feature) => (
          <div
            key={feature.title}
            className="relative bg-gradient-to-b dark:from-neutral-900 from-neutral-100 dark:to-neutral-950 to-white p-6 rounded-3xl overflow-hidden shadow-md dark:shadow-none border dark:border-neutral-800 transition-all"
          >
            <Grid size={20} />
            <p className="text-lg font-bold text-neutral-800 dark:text-white relative z-20">
              {feature.title}
            </p>
            <p className="text-neutral-600 dark:text-neutral-400 mt-2 text-base font-normal relative z-20">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )}

const grid = [
    {
        title: "HIPAA and SOC2 Compliant",
        description:
            "Our applications are HIPAA and SOC2 compliant, your data is safe with us, always.",
    },
    {
        title: "Automated Social Media Posting",
        description:
            "Schedule and automate your social media posts across multiple platforms to save time and maintain a consistent online presence.",
    },
    {
        title: "Advanced Analytics",
        description:
            "Gain insights into your social media performance with detailed analytics and reporting tools to measure engagement and ROI.",
    },
    {
        title: "Content Calendar",
        description:
            "Plan and organize your social media content with an intuitive calendar view, ensuring you never miss a post.",
    },
    {
        title: "Audience Targeting",
        description:
            "Reach the right audience with advanced targeting options, including demographics, interests, and behaviors.",
    },
    {
        title: "Social Listening",
        description:
            "Monitor social media conversations and trends to stay informed about what your audience is saying and respond in real-time.",
    }
];

export const Grid = ({
    pattern,
    size,
}: {
    pattern?: number[][];
    size?: number;
}) => {
    const p = pattern ?? [
        [Math.floor(Math.random() * 4) + 7, Math.floor(Math.random() * 6) + 1],
        [Math.floor(Math.random() * 4) + 7, Math.floor(Math.random() * 6) + 1],
        [Math.floor(Math.random() * 4) + 7, Math.floor(Math.random() * 6) + 1],
        [Math.floor(Math.random() * 4) + 7, Math.floor(Math.random() * 6) + 1],
        [Math.floor(Math.random() * 4) + 7, Math.floor(Math.random() * 6) + 1],
    ];
    return (
        <div className="pointer-events-none absolute left-1/2 top-0  -ml-20 -mt-2 h-full w-full [mask-image:linear-gradient(white,transparent)]">
            <div className="absolute inset-0 bg-gradient-to-r  [mask-image:radial-gradient(farthest-side_at_top,white,transparent)] dark:from-zinc-900/30 from-zinc-100/30 to-zinc-300/30 dark:to-zinc-900/30 opacity-100">
                <GridPattern
                    width={size ?? 20}
                    height={size ?? 20}
                    x="-12"
                    y="4"
                    squares={p}
                    className="absolute inset-0 h-full w-full  mix-blend-overlay dark:fill-white/10 dark:stroke-white/10 stroke-black/10 fill-black/10"
                />
            </div>
        </div>
    );
};

export function GridPattern({ width, height, x, y, squares, ...props }: any) {
    const patternId = useId();

    return (
        <svg aria-hidden="true" {...props}>
            <defs>
                <pattern
                    id={patternId}
                    width={width}
                    height={height}
                    patternUnits="userSpaceOnUse"
                    x={x}
                    y={y}
                >
                    <path d={`M.5 ${height}V.5H${width}`} fill="none" />
                </pattern>
            </defs>
            <rect
                width="100%"
                height="100%"
                strokeWidth={0}
                fill={`url(#${patternId})`}
            />
{ squares && (
  <svg x={x} y={y} className="overflow-visible">
    {(Array.from(
      new Set(squares.map(([x, y]: [number, number]) => `${x}-${y}`))
    ) as string[]).map((key) => {
      const [xStr, yStr] = key.split("-");
      const xVal = parseInt(xStr, 10);
      const yVal = parseInt(yStr, 10);
      return (
        <rect
          strokeWidth="0"
          key={key}
          width={width + 1}
          height={height + 1}
          x={xVal * width}
          y={yVal * height}
        />
      );
    })}
  </svg>
)}




        </svg>
    );
}
