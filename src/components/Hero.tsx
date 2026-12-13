"use client";

import { useTranslations } from "next-intl";
import OrbitingClusters from "@/components/OrbitingClusters";
import type { ClusterWithSlug } from "@/lib/clusters";

interface HeroProps {
  clusters: ClusterWithSlug[];
  query: string;
  onQueryChange: (query: string) => void;
  onSubmitQuery: (query: string) => void;
}

export default function Hero({ clusters, query, onQueryChange, onSubmitQuery }: HeroProps) {
  const t = useTranslations("Hero");

  return (
    <section id="home" className="relative w-full overflow-hidden bg-brand-background pt-16 pb-24">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-secondary/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-10 w-80 h-80 bg-brand-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-1/4 w-72 h-72 bg-brand-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl lg:text-6xl font-extrabold text-brand-text-body leading-tight mb-6">
              {t("title")}
            </h1>
            <p className="text-lg text-brand-text mb-6">
              {t("subtitle")}
            </p>
            <form
              className="flex flex-col gap-3 sm:flex-row"
              onSubmit={(event) => {
                event.preventDefault();
                onSubmitQuery(query);
              }}
            >
              <label className="sr-only" htmlFor="hero-search">
                {t("searchLabel")}
              </label>
              <input
                id="hero-search"
                type="search"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder={t("searchPlaceholder")}
                autoComplete="off"
                className="min-h-11 w-full rounded-full border border-brand-border bg-brand-card px-5 text-sm text-brand-text-body outline-none placeholder:text-brand-text/70 focus-visible:ring-2 focus-visible:ring-brand-primary/40"
              />
              <button
                type="submit"
                className="min-h-11 shrink-0 rounded-full bg-brand-primary px-6 font-semibold text-brand-on-primary hover:bg-brand-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40"
              >
                {t("searchButton")}
              </button>
            </form>
          </div>

          <OrbitingClusters clusters={clusters} />
        </div>

        <p className="mt-16 text-center text-[11px] text-brand-text/60 italic">
          {t("orderDisclaimer")}
        </p>
      </div>
    </section>
  );
}
