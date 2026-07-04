import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import {
  IconClipboardCopy,
  IconFileBroken,
  IconSignature,
} from "@tabler/icons-react";

// ✅ Skeleton Loader Component
const Skeleton = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-200 dark:from-neutral-900 dark:to-neutral-800 to-neutral-100" />
);

// ✅ Properly typed item structure
interface BentoItem {
  title: string;
  description: string;
  header: ReactNode;
  icon: ReactNode;
}

// ✅ Data for Grid Items
const items: BentoItem[] = [
  {
    title: "The Dawn of Innovation",
    description: "Explore the birth of groundbreaking ideas and inventions.",
    header: <Skeleton />,
    icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "The Digital Revolution",
    description: "Dive into the transformative power of technology.",
    header: <Skeleton />,
    icon: <IconFileBroken className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "The Art of Design",
    description: "Discover the beauty of thoughtful and functional design.",
    header: <Skeleton />,
    icon: <IconSignature className="h-4 w-4 text-neutral-500" />,
  },
];

// ✅ Main Component
export function BentoGridDemo() {
  return (
    <section className="w-full bg-white dark:bg-black">
      <div className="w-full p-0 m-0">
        {/* Heading */}
        <header className="mb-8 text-center px-4">
          <h2 className="text-4xl font-bold text-orange-500 font-montserrat tracking-wide">
            Related Courses
          </h2>
          <p className="mt-2 text-2xl font-semibold text-gray-900 dark:text-white font-montserrat tracking-wide">
            Unlock a High-Growth Career in the World of Digital Security
          </p>
        </header>

        {/* Full-width Grid */}
        <BentoGrid className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-4">
          {items.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={item.description}
              header={item.header}
              icon={item.icon}
              className="w-full"
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
