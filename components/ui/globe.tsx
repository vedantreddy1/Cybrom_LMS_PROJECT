"use client"

import { useEffect, useRef, useState } from "react"
import createGlobe, { COBEOptions } from "cobe"
import { useMotionValue, useSpring } from "motion/react"
import { cn } from "@/lib/utils"

const MOVEMENT_DAMPING = 1400

// const GLOBE_CONFIG: COBEOptions = {
//   width: 800,
//   height: 800,
//   devicePixelRatio: 2, // 2
//   onRender: () => {},
//   phi: 0,
//   theta: 0.3,
//   dark: 0,
//   diffuse: 0.4,
//   mapSamples: 8000, // 16000
//   mapBrightness: 1.2,
//   baseColor: [0.9529, 0.9373, 0.9255],
//   markerColor: [251 / 255, 100 / 255, 21 / 255],
//   glowColor: [0.4, 0.6, 0.7],
//   markers: [
//     { location: [14.5995, 120.9842], size: 0.03 },
//     { location: [19.076, 72.8777], size: 0.1 },
//     { location: [23.8103, 90.4125], size: 0.05 },
//     { location: [30.0444, 31.2357], size: 0.07 },
//     { location: [39.9042, 116.4074], size: 0.08 },
//     { location: [-23.5505, -46.6333], size: 0.1 },
//     { location: [19.4326, -99.1332], size: 0.1 },
//     { location: [40.7128, -74.006], size: 0.1 },
//     { location: [34.6937, 135.5022], size: 0.05 },
//     { location: [41.0082, 28.9784], size: 0.06 },
//   ],
// }
const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  devicePixelRatio: 2,

  onRender: () => {},

  phi: 0,
  theta: 0.3,

  // Don't make it black
  dark: 0.85,

  // More visible surface
  diffuse: 0.8,

  mapSamples: 12000,

  // Brightness of the map
  mapBrightness: 2.2,

  // 🌐 Soft blue/cyan globe surface
  baseColor: [0.18, 0.55, 0.75],

  // ✨ AI cyan nodes
  markerColor: [0.0, 0.95, 1.0],

  // 🔵 Blue/cyan atmospheric glow
  glowColor: [0.05, 0.55, 1.0],

  markers: [
    { location: [14.5995, 120.9842], size: 0.03 },
    { location: [19.076, 72.8777], size: 0.1 },
    { location: [23.8103, 90.4125], size: 0.05 },
    { location: [30.0444, 31.2357], size: 0.07 },
    { location: [39.9042, 116.4074], size: 0.08 },
    { location: [-23.5505, -46.6333], size: 0.1 },
    { location: [19.4326, -99.1332], size: 0.1 },
    { location: [40.7128, -74.006], size: 0.1 },
    { location: [34.6937, 135.5022], size: 0.05 },
    { location: [41.0082, 28.9784], size: 0.06 },
  ],
}
export default function Globe({
  className,
  config = GLOBE_CONFIG,
}: {
  className?: string
  config?: COBEOptions
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [size, setSize] = useState(0)

  const pointerInteracting = useRef<number | null>(null)
  const pointerInteractionMovement = useRef(0)
  const phi = useRef(0)

  const r = useMotionValue(0)
  const rs = useSpring(r, { mass: 1, damping: 30, stiffness: 100 })

  // ✅ Measure container correctly
  // useEffect(() => {
  //   if (!canvasRef.current) return

  //   const resize = () => {
  //     setSize(canvasRef.current!.parentElement!.offsetWidth)
  //   }

  //   resize()
  //   window.addEventListener("resize", resize)
  //   return () => window.removeEventListener("resize", resize)
  // }, [])
  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const resize = () => {
      clearTimeout(timeout);

      timeout = setTimeout(() => {
        setSize(canvasRef.current?.parentElement?.offsetWidth || 0);
      }, 150);
    };

    resize();

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      clearTimeout(timeout);
    };
  }, []);

  // ✅ Create globe only when size is known
  useEffect(() => {
    if (!canvasRef.current || size === 0) return

    const globe = createGlobe(canvasRef.current, {
      ...config,
      width: size * 2,
      height: size * 2,
      onRender: (state) => {
        if (!pointerInteracting.current) {
          // phi.current += 0.005
            phi.current += 0.005;
        }
        state.phi = phi.current + rs.get()
        state.width = size * 2
        state.height = size * 2
      },
    })

    canvasRef.current.style.opacity = "1"

    return () => globe.destroy()
  }, [size, rs, config])

  return (
    <div className={cn("relative", className)}>
      <canvas
        ref={canvasRef}
        className="w-full h-full opacity-0 transition-opacity duration-500"
        onPointerDown={(e) => (pointerInteracting.current = e.clientX)}
        onPointerUp={() => (pointerInteracting.current = null)}
        onPointerOut={() => (pointerInteracting.current = null)}
        onMouseMove={(e) => {
          if (pointerInteracting.current !== null) {
            r.set(r.get() + (e.clientX - pointerInteracting.current) / MOVEMENT_DAMPING)
          }
        }}
      />
    </div>
  )
}
