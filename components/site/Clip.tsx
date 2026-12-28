"use client";

// A silent looping clip from /public/media with a poster. Loads and plays only when visible; with
// reduced motion it stays on the poster.
import { useEffect, useRef } from "react";

export function Clip({ name, label, className = "", width = 720, height = 1280, priority = false }: { name: string; label: string; className?: string; width?: number; height?: number; priority?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      className={`block h-auto w-full bg-[#0c0e13] ${className}`}
      src={`/media/${name}.mp4`}
      poster={`/media/${name}.webp`}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload={priority ? "metadata" : "none"}
      aria-label={label}
    />
  );
}
