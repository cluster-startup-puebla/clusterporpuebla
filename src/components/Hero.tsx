"use client";

import { useTranslations } from "next-intl";
import OrbitingClusters from "@/components/OrbitingClusters";
import type { ClusterWithSlug } from "@/lib/clusters";

interface HeroProps {
  clusters: ClusterWithSlug[];
}

export default function Hero({ clusters }: HeroProps) {
  const t = useTranslations("Hero");

  return (
    <section id="home" className="relative w-full overflow-hidden bg-brand-background pt-16 pb-24">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-secondary/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-10 w-80 h-80 bg-brand-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-1/4 w-72 h-72 bg-brand-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Text */}
          <div className="max-w-2xl">
            <h1 className="text-5xl lg:text-6xl font-extrabold text-brand-text-body leading-tight mb-6">
              {t("title") || "Classified Ads category"}
            </h1>
            <p className="text-lg text-brand-text mb-10">
              {t("subtitle") || "Search and connect to your classified ads by new categories here."}
            </p>
          </div>

          {/* Right: Cluster logos orbiting */}
          <OrbitingClusters clusters={clusters} />

        </div>

        <p className="mt-16 text-center text-[11px] text-brand-text/60 italic">
          * el orden de aparición de los clústeres no sigue ningún criterio específico
        </p>
      </div>
    </section>
  );
}
