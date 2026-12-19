"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxItem = { image: StaticImageData; alt: string; caption?: string };

export function Lightbox({
  items,
  index,
  onChange,
  onClose,
}: {
  items: LightboxItem[];
  index: number | null;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const go = useCallback(
    (step: number) => {
      if (index === null) return;
      onChange((index + step + items.length) % items.length);
    },
    [index, items.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [open, go, onClose]);

  if (index === null) return null;
  const item = items[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption ?? item.alt}
      className="fixed inset-0 z-[100] flex animate-fade-in items-center justify-center bg-ink-900/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20"
        aria-label="Close"
      >
        <X className="size-6" />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          go(-1);
        }}
        className="absolute left-3 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:left-6"
        aria-label="Previous image"
      >
        <ChevronLeft className="size-6" />
      </button>
      <figure className="flex max-h-full max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <Image
          key={index}
          src={item.image}
          alt={item.alt}
          placeholder="blur"
          sizes="(max-width: 1024px) 92vw, 1024px"
          className="max-h-[80vh] w-auto animate-fade-in rounded-xl object-contain shadow-2xl"
        />
        <figcaption className="mt-4 text-center text-sm text-white/85">
          {item.caption ?? item.alt}
          <span className="ml-3 text-white/50">
            {index + 1} / {items.length}
          </span>
        </figcaption>
      </figure>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          go(1);
        }}
        className="absolute right-3 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:right-6"
        aria-label="Next image"
      >
        <ChevronRight className="size-6" />
      </button>
    </div>
  );
}
