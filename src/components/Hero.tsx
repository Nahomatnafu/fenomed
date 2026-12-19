"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/content/site";

const INTERVAL = 5000;

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = heroSlides.length;
  const go = useCallback((i: number) => setCurrent((i + count) % count), [count]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => go(current + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [current, paused, go]);

  return (
    <section
      id="hero"
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative isolate overflow-hidden bg-gradient-to-br from-mist via-white to-brand-50"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -right-24 size-[520px] rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute -bottom-40 -left-24 size-[420px] rounded-full bg-leaf-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(#0b63ce14_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <div className="mx-auto grid max-w-7xl px-4 pt-10 sm:px-6 lg:pt-16">
        {heroSlides.map((slide, i) => {
          const isActive = i === current;
          return (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!isActive}
              inert={!isActive}
              className={`col-start-1 row-start-1 grid items-center gap-10 transition-opacity duration-700 ease-out lg:grid-cols-[1.05fr_1fr] ${
                isActive ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <div className={`order-2 text-center lg:order-1 lg:text-left ${isActive ? "animate-fade-up" : ""}`}>
                <h1 className="text-4xl leading-[1.1] font-extrabold sm:text-5xl lg:text-6xl">
                  {slide.title}{" "}
                  {slide.highlight && (
                    <span className="bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">
                      {slide.highlight}
                    </span>
                  )}
                </h1>
                <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-500 lg:mx-0">{slide.text}</p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                  <a
                    href="#about"
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-500/35"
                  >
                    {slide.cta}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="rounded-full border border-slate-300 bg-white/70 px-7 py-3.5 font-semibold text-ink-900 backdrop-blur transition hover:border-brand-500 hover:text-brand-700"
                  >
                    Contact Us
                  </a>
                </div>
              </div>

              <div className="relative order-1 lg:order-2">
                <div
                  aria-hidden="true"
                  className="absolute inset-[8%] -z-10 rounded-full bg-gradient-to-tr from-brand-100 to-white blur-2xl"
                />
                <div
                  className={`mx-auto max-w-[600px] overflow-hidden rounded-[2rem] border border-white bg-white p-3 shadow-[0_30px_80px_-30px_rgba(11,45,82,0.35)] transition-transform duration-[1200ms] ease-out ${
                    isActive ? "scale-100" : "scale-95"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    preload={i === 0}
                    sizes="(max-width: 1024px) 90vw, 600px"
                    className="aspect-[16/10] h-auto w-full rounded-3xl object-cover"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 pt-10 pb-28 lg:pb-32">
        <button
          type="button"
          onClick={() => go(current - 1)}
          className="rounded-full border border-slate-200 bg-white/80 p-2 text-ink-900 shadow-sm backdrop-blur transition hover:border-brand-500 hover:text-brand-700"
          aria-label="Previous slide"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === current}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-brand-600" : "w-2.5 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(current + 1)}
          className="rounded-full border border-slate-200 bg-white/80 p-2 text-ink-900 shadow-sm backdrop-blur transition hover:border-brand-500 hover:text-brand-700"
          aria-label="Next slide"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </section>
  );
}
