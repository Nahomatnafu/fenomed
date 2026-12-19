import { ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import { company, nav, newsletter, productCategories } from "@/content/site";
import { Logo } from "./Logo";
import { LinkedInIcon, XIcon } from "./BrandIcons";
import { NewsletterForm } from "./NewsletterForm";

const usefulLinks = [
  { label: "Home", href: "#hero" },
  { label: "About us", href: "#about" },
  { label: "Product", href: "#product" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact us", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="bg-ink-900 text-white/75">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1.1fr_1.3fr]">
        <div>
          <Logo variant="white" className="h-9 w-auto" />
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden="true" />
              <span>
                {company.address}, {company.city}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden="true" />
              <a href={company.phoneHref} className="hover:text-white">
                {company.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden="true" />
              <a href={`mailto:${company.emails[0]}`} className="break-all hover:text-white">
                {company.emails[0]}
              </a>
            </li>
          </ul>
          <div className="mt-6 flex gap-2.5">
            <a
              href={company.social.x}
              target="_blank"
              rel="noopener"
              aria-label="FenoMed on X"
              className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-500"
            >
              <XIcon />
            </a>
            <a
              href={company.social.linkedin}
              target="_blank"
              rel="noopener"
              aria-label="FenoMed on LinkedIn"
              className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-500"
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>

        <FooterLinks title="Useful Links" links={usefulLinks} />
        <FooterLinks title="Our Products" links={productCategories.map((c) => ({ label: c, href: "#product" }))} />

        <div>
          <h4 className="text-base font-bold text-white">{newsletter.title}</h4>
          <p className="mt-4 text-sm leading-relaxed">{newsletter.text}</p>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm sm:flex-row sm:px-6">
          <p>
            &copy; Copyright <strong className="text-white">{company.name}</strong>. All Rights Reserved
          </p>
          <nav aria-label="Footer" className="flex gap-5">
            {nav.slice(1).map((n) => (
              <a key={n.id} href={n.href} className="hover:text-white">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="text-base font-bold text-white">{title}</h4>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="group inline-flex items-start gap-1.5 transition hover:text-white">
              <ChevronRight
                className="mt-0.5 size-4 shrink-0 text-brand-300 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
