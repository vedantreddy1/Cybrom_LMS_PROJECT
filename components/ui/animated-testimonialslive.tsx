"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

type Testimonial = {
  quote: string;
  name: string;
  designation: string;
  src: string;
  companylogo: string;
};

export const AnimatedTestimonials = ({
  testimonials,
  autoplay = false,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
}) => {
  const [active, setActive] = useState(0);

  const handleNext = () => setActive((prev) => (prev + 1) % testimonials.length);
  const handlePrev = () =>
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  // const isActive = (index: number) => index === active;

  useEffect(() => {
    if (autoplay) {
      const interval = setInterval(handleNext, 5000);
      return () => clearInterval(interval);
    }
  }, [autoplay]);

  const randomRotateY = () => Math.floor(Math.random() * 21) - 10;

  if (!testimonials.length) {
    return null;
  }

  return (
    <div className="bg-[linear-gradient(to_bottom,#141416,#0D0BAA)] text-white py-10 md:py-16">
      {/* Heading */}
      <div className="text-center mb-10 px-4">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          Testimonials
        </h1>
        <p className="text-gray-400 mt-2 text-sm md:text-base">
          What our students and professionals say about us
        </p>
      </div>

      {/* Layout */}
      <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-center gap-12">
        {/* Image */}
        {/* <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-96 flex-shrink-0">
          <AnimatePresence>
            {testimonials.map((t, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9, rotate: randomRotateY() }}
                animate={{
                  opacity: isActive(index) ? 1 : 0.6,
                  scale: isActive(index) ? 1 : 0.95,
                  rotate: isActive(index) ? 0 : randomRotateY(),
                  zIndex: isActive(index) ? 20 : 5,
                }}
                exit={{ opacity: 0, scale: 0.9, rotate: randomRotateY() }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                <div className="relative w-full h-full rounded-3xl overflow-hidden bg-white shadow-lg">
                  <Image
                    src={t.src}
                    alt={t.name}
                    fill
                    className="object-cover rounded-3xl"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div> */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-96 flex-shrink-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.9, rotate: randomRotateY() }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                rotate: randomRotateY(),
              }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0"
            >
              <div className="relative w-full h-full rounded-3xl overflow-hidden bg-white shadow-lg">
                <Image
                  src={testimonials[active].src}
                  alt={testimonials[active].name}
                  fill
                  sizes="(max-width:768px) 288px, 320px"
                  className="object-cover rounded-3xl"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Text + Buttons */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4 max-w-md">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              {testimonials[active].name}
            </h3>
            <p className="text-gray-300 text-sm sm:text-lg md:text-lg mt-1">
              {testimonials[active].designation}
            </p>

            <div className="relative w-32 h-12 mt-3 mx-auto md:mx-0">
              <Image
                src={testimonials[active].companylogo}
                alt={testimonials[active].name}
                fill
                className="object-contain"
              />
            </div>

            <p className="mt-3 text-xs sm:text-sm md:text-base text-gray-200 leading-relaxed max-w-[40ch] mx-auto md:mx-0">
              {testimonials[active].quote}
            </p>
          </motion.div>

          {/* Buttons */}
          <div className="flex gap-4 mt-6 justify-center md:justify-start">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handlePrev}
              className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full cursor-pointer bg-gray-100 hover:bg-gray-300 transition"
            >
              <IconArrowLeft className="h-5 w-5 sm:h-6 sm:w-6 text-black" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleNext}
              className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full cursor-pointer bg-gray-100 hover:bg-gray-300 transition"
            >
              <IconArrowRight className="h-5 w-5 sm:h-6 sm:w-6 text-black" />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};
