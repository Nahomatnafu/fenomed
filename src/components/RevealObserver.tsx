"use client";

import { useEffect } from "react";

// Fades in every [data-reveal] element the first time it scrolls into view.
// Content stays visible without JS because the hidden state only applies under .js-reveal.
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );
    root.classList.add("js-reveal");
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
