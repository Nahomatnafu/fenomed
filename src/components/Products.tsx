"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { productsSection as p, productCategories } from "@/content/site";
import { SectionTitle } from "./SectionTitle";
import { Lightbox } from "./Lightbox";

const AUTOPLAY_MS = 3500;

export function Products() {
  const track = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  const scroll = useCallback((dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (paused || open !== null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => scroll(1), AUTOPLAY_MS);
    return () => window.clearInterval(t);
  }, [paused, open, scroll]);

  const items = p.items.map((it) => ({ image: it.image, alt: it.alt, caption: it.name }));

  return (
    <section id="product" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow="What we supply" title={p.title} intro={p.intro} />

        <ul data-reveal className="mb-12 flex flex-wrap justify-center gap-2.5" aria-label="Product categories">
          {productCategories.map((c) => (
            <li
              key={c}
              className="rounded-full border border-brand-100 bg-white px-4 py-2 text-sm font-medium text-ink-700 shadow-sm"
            >
              {c}
            </li>
          ))}
        </ul>

        <div
          data-reveal
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <ul
            ref={track}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4"
            aria-label="Featured products"
          >
            {p.items.map((item, i) => (
              <li
                key={item.name}
                className="w-[78%] shrink-0 snap-start sm:w-[calc((100%-20px)/2)] md:w-[calc((100%-40px)/3)] lg:w-[calc((100%-60px)/4)]"
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group block w-full overflow-hidden rounded-2xl border border-slate-100 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/10"
                >
                  <div className="relative aspect-[4/3] bg-white p-5">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 78vw, (max-width: 1024px) 45vw, 300px"
                      className="object-contain p-5 transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 rounded-full bg-ink-900/70 p-2 text-white opacity-0 transition group-hover:opacity-100">
                      <Expand className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="border-t border-slate-100 px-5 py-4">
                    <p className="line-clamp-1 font-display font-semibold text-ink-900">{item.name}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => scroll(-1)}
              className="rounded-full border border-slate-200 bg-white p-3 text-ink-900 shadow-sm transition hover:border-brand-500 hover:text-brand-700"
              aria-label="Previous products"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              className="rounded-full border border-slate-200 bg-white p-3 text-ink-900 shadow-sm transition hover:border-brand-500 hover:text-brand-700"
              aria-label="Next products"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </section>
  );
}
