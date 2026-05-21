"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import ClusterCard from "./ClusterCard";
import { useSearchStore } from "@/store/useSearchStore";
import type { ClusterWithSlug } from "@/lib/clusters";

interface ClustersGridProps {
  clusters: ClusterWithSlug[];
}

export default function ClustersGrid({ clusters }: ClustersGridProps) {
  const t = useTranslations("Clusters");
  const { searchTerm } = useSearchStore();

  const filteredClusters = useMemo(() => {
    if (!searchTerm.trim()) return clusters;
    const lower = searchTerm.toLowerCase();
    return clusters.filter(
      (c) =>
        c.name.toLowerCase().includes(lower) ||
        c.legalName.toLowerCase().includes(lower) ||
        c.address.toLowerCase().includes(lower),
    );
  }, [searchTerm, clusters]);

  return (
    <section
      id="clusters"
      className="py-20 bg-brand-muted relative z-10 border-t border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text-body mb-4">
            {t("title") || "Directorio de Clusters"}
          </h2>
          <p className="text-brand-text text-sm md:text-base leading-relaxed">
            {t("subtitle") ||
              "Encuentra y conecta con los principales clusters especializados por región e industria."}
          </p>
        </div>

        {filteredClusters.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-brand-text text-lg">{t("noResults", { searchTerm })}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredClusters.map((cluster) => (
              <ClusterCard
                key={cluster.id}
                slug={cluster.slug}
                name={cluster.name}
                legalName={cluster.legalName}
                logo={cluster.logo}
                status={cluster.status}
                address={cluster.address}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
