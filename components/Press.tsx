import { Marquee } from "@/components/magicui/marquee";

const press = [
  "TheNewYorkTimes",
  "TheWashingtonPost",
  "Forbes",
  "Bloomberg",
  "BusinessInsider",
  "TechCrunch",
  "TheGuardian",
  "Wired",
];

export function Press() {
  const logos = [...press, ...press]; // Duplicate for smooth infinite scroll

  return (
    <section id="press" className="relative overflow-hidden py-12">
      <h3 className="mb-6 text-center text-sm font-semibold text-gray-500 dark:text-gray-400">
        FEATURED IN
      </h3>

      <div className="relative w-full">
        <Marquee className="[--duration:40s]">
          {logos.map((logo, idx) => (
            <img
              key={idx}
              src={`https://cdn.magicui.design/press/${logo}.svg`}
              alt={`Logo of ${logo}`}
              width={120}
              height={40}
              className="mx-6 h-10 w-auto dark:brightness-0 dark:invert"
            />
          ))}
        </Marquee>

        {/* Side gradients for fade effect */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-white dark:from-black" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-white dark:from-black" />
      </div>
    </section>
  );
}
