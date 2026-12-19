import { Dna, HeartPulse, Pill, Thermometer } from "lucide-react";
import { services } from "@/content/site";

const icons = { heart: HeartPulse, thermometer: Thermometer, pills: Pill, dna: Dna };

export function Services() {
  return (
    <section id="featured-services" aria-label="What we offer" className="relative z-10 -mt-16 pb-8">
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {services.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <article
              key={s.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-[0_10px_40px_-18px_rgba(11,45,82,0.25)] transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-[0_24px_50px_-20px_rgba(11,99,206,0.35)]"
            >
              <div className="mb-5 inline-flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-500 group-hover:to-brand-700 group-hover:text-white">
                <Icon className="size-7" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-500">{s.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
