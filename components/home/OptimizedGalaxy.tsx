// components/homePage/OptimizedGalaxy.tsx
"use client";

import { useEffect, useRef } from "react";

export default function OptimizedGalaxy({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let width = (canvas.width = canvas.clientWidth);
    let height = (canvas.height = canvas.clientHeight);
    const particles: { x: number; y: number; r: number; vx: number; vy: number; hue: number }[] = [];
    const particleCount = Math.max(20, Math.round((width * height) / 60000)); // scale with size

    function init() {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        const r = 0.8 + Math.random() * 2.2;
        const x = width / 2 + (Math.random() - 0.5) * width * 0.7;
        const y = height / 2 + (Math.random() - 0.5) * height * 0.5;
        const vx = (Math.random() - 0.5) * 0.2;
        const vy = (Math.random() - 0.5) * 0.2;
        const hue = 180 + Math.random() * 60;
        particles.push({ x, y, r, vx, vy, hue });
      }
    }

    let last = performance.now();
    function step(now: number) {
      const dt = (now - last) / 16.666;
      last = now;
      // clear with soft alpha to create subtle trails
      ctx.fillStyle = "rgba(6,6,17,0.28)";
      ctx.fillRect(0, 0, width, height);

      // draw subtle gradient center glow
      const g = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height) / 1.5);
      g.addColorStop(0, "rgba(20,24,40,0.35)");
      g.addColorStop(1, "rgba(6,6,17,0.0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      // draw particles
      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx += (Math.random() - 0.5) * 0.02;
        p.vy += (Math.random() - 0.5) * 0.02;

        // slight orbit around center
        const dx = p.x - width / 2;
        const dy = p.y - height / 2;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dy, dx) + 0.0005 * dt;
        const orbitFactor = 0.98 + 0.0008 * (Math.random() - 0.5);
        p.x = width / 2 + Math.cos(angle) * dist * orbitFactor;
        p.y = height / 2 + Math.sin(angle) * dist * orbitFactor;

        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue}, 80%, 60%, 0.85)`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(step);
    }

    function onResize() {
      width = (canvas.width = canvas.clientWidth);
      height = (canvas.height = canvas.clientHeight);
      init();
    }

    init();
    rafRef.current = requestAnimationFrame(step);
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={`w-full h-full block ${className}`} style={{ willChange: "transform" }} />;
}
