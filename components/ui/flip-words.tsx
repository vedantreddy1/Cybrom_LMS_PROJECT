"use client"

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { AnimatePresence, motion } from "motion/react"
import { cn } from "@/lib/utils"

interface FlipWordsProps {
  words: string[]
  duration?: number
  className?: string
}

const FlipWordsComponent = ({
  words,
  duration = 3000,
  className,
}: FlipWordsProps) => {
  const [index, setIndex] = useState(0)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // ✅ Mobile detection (one-time)
  const isMobile = useMemo(() => {
    if (typeof window === "undefined") return false
    return window.innerWidth <= 640
  }, [])

  const nextWord = useCallback(() => {
    setIndex((prev) => (prev + 1) % words.length)
  }, [words.length])

  useEffect(() => {
    timeoutRef.current = setTimeout(nextWord, duration)
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [index, duration, nextWord])

  return (
    <div
      className={cn(
        "relative inline-block overflow-hidden",
        className
      )}
      // ✅ Fixed height prevents layout shift
      style={{ minHeight: "1.2em" }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{
            duration: 0.4,
            ease: "easeOut",
          }}
          className="inline-block whitespace-nowrap"
        >
          {/* 🔥 Desktop = letter animation */}
          {!isMobile
            ? words[index].split("").map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.04,
                    duration: 0.2,
                  }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))
            : words[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

/* ✅ Prevent unnecessary re-renders */
export const FlipWords = React.memo(FlipWordsComponent)
