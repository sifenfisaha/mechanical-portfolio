"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";

export type Slide = { src: StaticImageData; alt: string };

const INTERVAL = 5000;

// Crossfading hero renders. Rotation stops for reduced motion, while the
// pointer or focus is inside, and for good once a dot is chosen.
export function HeroSlides({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (paused || stopped) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      INTERVAL,
    );
    return () => window.clearInterval(id);
  }, [paused, stopped, slides.length]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] border border-line bg-panel-2">
        {slides.map((slide, i) => (
          <Image
            key={slide.alt}
            src={slide.src}
            alt={slide.alt}
            aria-hidden={i !== index}
            preload={i === 0}
            placeholder="blur"
            sizes="(min-width: 1200px) 560px, (min-width: 768px) 47vw, 100vw"
            className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="absolute bottom-3 right-3 flex gap-1.5 rounded-full bg-black/55 px-2.5 py-2 backdrop-blur-sm">
        {slides.map((slide, i) => (
          <button
            key={slide.alt}
            type="button"
            aria-label={`Show image ${i + 1} of ${slides.length}`}
            aria-current={i === index}
            onClick={() => {
              setIndex(i);
              setStopped(true);
            }}
            className={`h-1.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              i === index ? "w-5 bg-accent" : "w-1.5 bg-white/70 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
