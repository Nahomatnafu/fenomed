import { ArrowRight } from "lucide-react";
import { cta } from "@/content/site";

export function CallToAction() {
  return (
    <section id="cta" className="px-4 py-16 sm:px-6">
      <div
        data-reveal
        className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-ink-900 px-6 py-14 text-center text-white sm:px-12"
      >
        <div aria-hidden="true" className="absolute -top-24 -right-16 size-72 rounded-full bg-white/10 blur-2xl" />
        <div aria-hidden="true" className="absolute -bottom-28 -left-10 size-72 rounded-full bg-leaf-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <h3 className="text-2xl font-bold text-white sm:text-3xl">{cta.title}</h3>
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">{cta.text}</p>
          <a
            href="#contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-brand-700 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            {cta.button}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
