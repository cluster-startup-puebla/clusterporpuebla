"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/modules/cores/i18n/src/config/routing";

export default function CTA() {
  const t = useTranslations("CTA");

  return (
    <section id="resources" className="relative z-10 overflow-hidden bg-[#011F21] py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          {t("title")}
        </h2>
        <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
          {t("description")}
        </p>
        <Link
          href="/#clusters"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-primary px-8 py-3 text-lg font-bold text-brand-on-primary hover:bg-brand-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40"
        >
          {t("button")}
        </Link>
      </div>
    </section>
  );
}
