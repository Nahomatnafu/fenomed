"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Clock, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { company, nav, productCategories } from "@/content/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const linkCls = (id: string) =>
    `relative px-3 py-2 text-[15px] font-medium transition-colors hover:text-brand-600 ${
      active === id ? "text-brand-600" : "text-ink-900"
    }`;

  return (
    <>
      {/* Top bar */}
      <div className="bg-ink-900 text-[13px] text-white/85">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-center px-4 sm:px-6 md:justify-between">
          <p className="hidden items-center gap-2 md:flex">
            <Clock className="size-4 text-brand-300" aria-hidden="true" />
            {company.hours}
          </p>
          <a href={company.phoneHref} className="flex items-center gap-2 font-semibold hover:text-white">
            <Phone className="size-4 text-brand-300" aria-hidden="true" />
            Call us now {company.phone}
          </a>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-slate-200/70 bg-white/85 shadow-[0_6px_24px_-12px_rgba(11,45,82,0.25)] backdrop-blur-lg"
            : "border-transparent bg-white"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-4 px-4 sm:px-6">
          <Link href="/" className="mr-auto shrink-0" aria-label="FenoMed home">
            <Logo className="h-9 w-auto sm:h-10" preload />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) =>
                item.id === "product" ? (
                  <li key={item.id} className="group relative">
                    <a href={item.href} className={`${linkCls(item.id)} inline-flex items-center gap-1`}>
                      {item.label}
                      <ChevronDown className="size-4 transition-transform group-hover:rotate-180" aria-hidden="true" />
                    </a>
                    <div className="invisible absolute top-full left-1/2 w-80 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <ul className="rounded-2xl border border-slate-100 bg-white p-2 shadow-xl shadow-ink-900/10">
                        {productCategories.map((c) => (
                          <li key={c}>
                            <a
                              href="#product"
                              className="block rounded-lg px-4 py-2.5 text-sm text-ink-700 transition hover:bg-brand-50 hover:text-brand-700"
                            >
                              {c}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.id}>
                    <a href={item.href} className={linkCls(item.id)} aria-current={active === item.id ? "true" : undefined}>
                      {item.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <a
            href="#product"
            className="ml-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/25 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-500/30"
          >
            <span className="hidden sm:inline">Our </span>Products
          </a>

          <button
            type="button"
            className="rounded-lg p-2 text-ink-900 hover:bg-slate-100 lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="fixed inset-x-0 top-[72px] bottom-0 animate-fade-in overflow-y-auto border-t border-slate-100 bg-white px-4 pt-4 pb-10 lg:hidden">
            <ul className="space-y-1">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-base font-medium ${
                      active === item.id ? "bg-brand-50 text-brand-700" : "text-ink-900"
                    }`}
                  >
                    {item.label}
                  </a>
                  {item.id === "product" && (
                    <ul className="mt-1 mb-2 ml-4 space-y-1 border-l border-slate-200 pl-3">
                      {productCategories.map((c) => (
                        <li key={c}>
                          <a
                            href="#product"
                            onClick={() => setMenuOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm text-ink-500"
                          >
                            {c}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>
    </>
  );
}
