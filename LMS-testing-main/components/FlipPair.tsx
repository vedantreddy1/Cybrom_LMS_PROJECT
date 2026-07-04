"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

interface FlipPairProps {
  pairs: { value: string; label: string }[];
  duration?: number; // time between flips
  className?: string;
  valueClassName?: string;
  labelClassName?: string;
}

export const FlipPair = ({
  pairs,
  duration = 3000,
  className,
  valueClassName,
  labelClassName,
}: FlipPairProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!isAnimating) {
      const timeout = setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % pairs.length);
        setIsAnimating(true);
      }, duration);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, duration, isAnimating, pairs.length]);

  return (
    <div className={cn("flex items-center ", className)}>
      {["value"].map((key) => (
        <AnimatePresence mode="wait" key={key}>
          <motion.div
            key={pairs[currentIndex][key as "value"]}
            className={cn(
              "inline-block relative z-10",
              key === "value" ? valueClassName : labelClassName
            )}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            onAnimationComplete={() => setIsAnimating(false)}
          >
           {Array.from(pairs[currentIndex][key as "value"]).map((letter, i) => (
  <motion.span
    key={letter + i}
    initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    exit={{ opacity: 0, y: -10, filter: "blur(8px)" }}
    transition={{ delay: i * 0.03, duration: 0.2 }}
    className="inline-block"
  >
    {letter === " " ? "\u00A0" : letter}
  </motion.span>
))}

          </motion.div>
        </AnimatePresence>
      ))}
    </div>
  );
};
