"use client";

import { useTranslations } from "next-intl";

export default function Collaborators() {
  const t = useTranslations("Collaborators");

  return (
    <section id="directory" className="py-20 bg-white dark:bg-brand-background relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-brand-primary font-bold text-sm tracking-widest uppercase mb-2">
            {t("sectionTitle") || "Colaboración"}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text-body">
            {t("sectionSubtitle") || "CON EL APOYO DE"}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Card 1 */}
          <div className="border border-gray-200 dark:border-gray-800 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all bg-white dark:bg-gray-900 group">
            <div className="h-20 flex items-center mb-6">
              <img src="/assets/logo_puebla_gob.svg" alt="Gobierno de Puebla" className="h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="text-xl font-bold text-brand-text-body mb-3">{t("feature1.title") || "Gobierno e Instituciones"}</h3>
            <p className="text-brand-text text-sm leading-relaxed mb-4">{t("feature1.description") || "Fomentando el crecimiento económico a través de alianzas estratégicas."}</p>
            <a href="https://www.puebla.gob.mx/" target="_blank" rel="noopener noreferrer" className="text-brand-primary font-medium hover:underline text-sm flex items-center gap-1">
              {t("learnMore")} <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          {/* Card 2 */}
          <div className="border border-gray-200 dark:border-gray-800 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all bg-white dark:bg-gray-900 group">
            <div className="h-20 flex items-center mb-6">
              <img src="/assets/sedetra.png" alt="Iniciativa Privada" className="h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="text-xl font-bold text-brand-text-body mb-3">{t("feature2.title") || "Iniciativa Privada"}</h3>
            <p className="text-brand-text text-sm leading-relaxed mb-4">{t("feature2.description") || "Aportando innovación tecnológica e infraestructura compartida."}</p>
            <a href={t("feature2.link") || "#"} target="_blank" rel="noopener noreferrer" className="text-brand-primary font-medium hover:underline text-sm flex items-center gap-1">
              {t("learnMore")} <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
