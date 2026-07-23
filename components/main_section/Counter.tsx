"use client";
import { useState, useEffect } from "react";

interface CounterProps {
  target: number;
  duration?: number; // total animation duration in ms
  onUpdate?: (value: number) => void; // optional callback
}

export const Counter = ({ target, duration = 2000, onUpdate }: CounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start: number | null = null;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const value = Math.floor(progress * target);
      setCount(value);
      if (onUpdate) onUpdate(value);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
        if (onUpdate) onUpdate(target);
      }
    };

    requestAnimationFrame(step);
  }, [target, duration, onUpdate]);

  return <>{count}</>;
};
