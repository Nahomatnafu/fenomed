"use client";

import Image from "next/image";
import { useState } from "react";
import { ZoomIn } from "lucide-react";
import { gallerySection as g } from "@/content/site";
import { SectionTitle } from "./SectionTitle";
import { Lightbox } from "./Lightbox";

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow="In the community" title={g.title} intro={g.intro} />
      </div>

      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {g.items.map((item, i) => (
            <li key={i} data-reveal style={{ "--reveal-delay": `${(i % 4) * 70}ms` } as React.CSSProperties}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100"
                aria-label={`View photo: ${item.alt}`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-ink-900/80 via-ink-900/10 to-transparent p-4 text-left opacity-0 transition duration-300 group-hover:opacity-100">
                  <span className="flex items-center gap-2 text-sm font-medium text-white">
                    <ZoomIn className="size-4 shrink-0" aria-hidden="true" />
                    <span className="line-clamp-2">{item.alt}</span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox items={g.items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </section>
  );
}
