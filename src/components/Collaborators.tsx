"use client";

import { useTranslations } from "next-intl";

export default function Collaborators() {
  const t = useTranslations("Collaborators");

  return (
    <section id="directory" className="py-10 bg-brand-card border-y border-brand-border relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
          <p className="text-brand-text font-semibold text-xs tracking-widest uppercase">
            {t("sectionSubtitle") || "Con el apoyo de"}
          </p>
          <div className="flex items-center gap-10 md:gap-14 opacity-80">
            <a href="https://www.puebla.gob.mx/" target="_blank" rel="noopener noreferrer" aria-label="Gobierno de Puebla">
              <img
                src="/assets/logo_puebla_gob.svg"
                alt="Gobierno de Puebla"
                className="h-10 md:h-12 object-contain grayscale dark:invert dark:grayscale-0 hover:grayscale-0 transition-all"
              />
            </a>
            <img
              src="/assets/sedetra.png"
              alt="SEDETRA"
              className="h-10 md:h-12 object-contain grayscale dark:invert dark:grayscale-0 hover:grayscale-0 transition-all"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
