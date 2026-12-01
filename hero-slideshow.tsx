"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const slides = [
  "/images/bg1.jpg",
  "/images/bg2.jpg",
  "/images/bg3.jpg",
];

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {slides.map((src, i) => (
        <div
          key={src}
          className={cn(
            "absolute inset-0 bg-cover bg-center transition-opacity duration-[1600ms] ease-out will-change-transform",
            i === index ? "opacity-100 scale-105" : "opacity-0 scale-100"
          )}
          style={{
            backgroundImage: `url(${src})`,
            transitionProperty: "opacity, transform",
            transitionDuration: i === index ? "8s, 8s" : "1.6s, 1.6s",
          }}
        />
      ))}
      {/* Strong readability scrim — keeps white headline legible on every slide */}
      <div className="absolute inset-0 bg-ink/78" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(139,28,74,0.35),transparent_50%)]" />
    </div>
  );
}
