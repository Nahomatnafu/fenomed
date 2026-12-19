import { Mail, MapPin, Navigation, PhoneCall } from "lucide-react";
import { company, contactSection as c } from "@/content/site";
import { SectionTitle } from "./SectionTitle";
import { ContactForm } from "./ContactForm";

const { lat, lng } = company.map;
const mapSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=16&hl=en&output=embed`;
const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

export function Contact() {
  return (
    <section id="contact" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle eyebrow="Get in touch" title={c.title} intro={c.intro} />

        {/* Map */}
        <div data-reveal className="relative overflow-hidden rounded-3xl border border-white shadow-xl shadow-ink-900/10">
          <iframe
            src={mapSrc}
            title="Map showing the location of FenoMed Medical Equipment Importer"
            className="block h-[380px] w-full border-0 saturate-[0.85] sm:h-[440px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="m-3 rounded-2xl bg-white/95 p-5 shadow-lg backdrop-blur sm:absolute sm:top-5 sm:left-5 sm:m-0 sm:max-w-xs">
            <p className="font-display text-lg font-bold text-ink-900">{company.name}</p>
            <p className="mt-1 text-sm text-ink-500">
              {company.address}, {company.city}
            </p>
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              <Navigation className="size-4" aria-hidden="true" />
              Get directions
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal className="grid content-start gap-5">
            <InfoCard icon={<MapPin className="size-6" />} title="Our Address">
              {company.address}
            </InfoCard>
            <InfoCard icon={<Mail className="size-6" />} title="Email Us">
              {company.emails.map((e) => (
                <a key={e} href={`mailto:${e}`} className="block break-all hover:text-brand-700">
                  {e}
                </a>
              ))}
            </InfoCard>
            <InfoCard icon={<PhoneCall className="size-6" />} title="Call Us">
              <a href={company.phoneHref} className="hover:text-brand-700">
                {company.phone}
              </a>
            </InfoCard>
          </div>

          <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon,
  title,
  children,
  className = "",
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm ${className}`}>
      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600" aria-hidden="true">
        {icon}
      </div>
      <div className="min-w-0">
        <h3 className="text-base font-bold">{title}</h3>
        <div className="mt-1 text-[15px] leading-relaxed text-ink-500">{children}</div>
      </div>
    </div>
  );
}
