"use client";

import { useTranslations } from "next-intl";

const allies = [
  {
    src: "/aliados/logo-estado.svg",
    alt: "Gobierno del Estado de Puebla",
    href: "https://www.puebla.gob.mx/",
    frame: "h-12 md:h-14",
  },
  {
    src: "/aliados/logo-sedetra.png",
    alt: "SEDETRA",
    href: "https://sedetra.puebla.gob.mx/",
    frame: "h-10 md:h-12",
  },
  {
    src: "/aliados/logo-cinco-de-mayo.png",
    alt: "Puebla Cinco de Mayo",
    href: "https://www.puebla.gob.mx/",
    frame: "h-12 md:h-14",
  },
];

export default function Collaborators() {
  const t = useTranslations("Collaborators");

  return (
    <section id="directory" className="py-10 bg-brand-card border-y border-brand-border relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
          <p className="text-brand-text font-semibold text-xs tracking-widest uppercase">
            {t("sectionSubtitle") || "Con el apoyo de"}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {allies.map((ally) => (
              <a
                key={ally.src}
                href={ally.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ally.alt}
                className="bg-white rounded-xl px-3 py-2"
              >
                <img src={ally.src} alt={ally.alt} className={`${ally.frame} w-auto object-contain`} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
