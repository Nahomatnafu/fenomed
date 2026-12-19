import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { aboutSection as a } from "@/content/site";
import { SectionTitle } from "./SectionTitle";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow="Who we are" title={a.title} intro={a.intro} />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rotate-[-2deg] rounded-[2rem] bg-gradient-to-br from-brand-100 to-leaf-500/15"
            />
            <Image
              src={a.image}
              alt={a.imageAlt}
              placeholder="blur"
              sizes="(max-width: 1024px) 92vw, 600px"
              className="h-auto w-full rounded-3xl object-cover shadow-xl"
            />
            <div className="absolute -bottom-6 left-6 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-xl sm:left-auto sm:-right-6">
              <p className="font-display text-3xl font-extrabold text-brand-700">2016</p>
              <p className="text-sm font-medium text-ink-500">Established</p>
            </div>
          </div>

          <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties} className="pt-4 lg:pt-0">
            <h3 className="text-2xl font-bold sm:text-3xl">{a.heading}</h3>
            <p className="mt-4 text-lg leading-relaxed text-ink-700 italic">{a.lead}</p>
            <ul className="mt-7 space-y-4">
              {a.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <CircleCheck className="mt-0.5 size-6 shrink-0 text-leaf-600" aria-hidden="true" />
                  <span className="leading-relaxed text-ink-700">{p}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 leading-relaxed text-ink-500">{a.closing}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
