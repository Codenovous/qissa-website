"use client";
import { useEffect, useRef } from "react";

/** Muted, looping, inline video that only autoplays when visible and when the user hasn't asked for reduced motion. */
export function VideoLoop({ src, poster, label, position }: { src: string; poster?: string; label: string; position?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: position }}
    />
  );
}
