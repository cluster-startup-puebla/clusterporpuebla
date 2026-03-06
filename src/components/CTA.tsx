"use client";

import { useTranslations } from "next-intl";

export default function CTA() {
  const t = useTranslations("CTA");

  return (
    <section id="resources" className="py-24 relative z-10 overflow-hidden bg-brand-primary">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mt-20 -mr-20"></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          {t("title") || "¿Listo para potenciar tu negocio?"}
        </h2>
        <p className="text-brand-background/80 text-lg mb-10 max-w-2xl mx-auto">
          {t("description") || "Únete a nuestra plataforma y conecta con miles de empresas y clientes potenciales en tu región."}
        </p>
        <button className="bg-white text-brand-primary hover:bg-gray-100 px-8 py-3 rounded-full font-bold text-lg transition-colors shadow-lg hover:shadow-xl">
          {t("button") || "Comenzar ahora"}
        </button>
      </div>
    </section>
  );
}
