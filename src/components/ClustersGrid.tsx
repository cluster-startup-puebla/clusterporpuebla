"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import ClusterCard from "./ClusterCard";
import ClusterFilters from "./ClusterFilters";
import {
  EMPTY_CLUSTER_FILTERS,
  filterClusters,
  hasActiveFilters,
  type ClusterFilterState,
} from "@/lib/cluster-filters";
import type { ClusterWithSlug } from "@/lib/clusters";

interface ClustersGridProps {
  clusters: ClusterWithSlug[];
}

export default function ClustersGrid({ clusters }: ClustersGridProps) {
  const t = useTranslations("Clusters");
  const [filters, setFilters] = useState<ClusterFilterState>(EMPTY_CLUSTER_FILTERS);

  const filteredClusters = useMemo(
    () => filterClusters(clusters, filters),
    [clusters, filters],
  );
  const filtering = hasActiveFilters(filters);

  return (
    <section
      id="clusters"
      className="scroll-mt-28 py-20 bg-brand-muted relative z-10 border-t border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text-body mb-4">
            {t("title") || "Directorio de Clusters"}
          </h2>
          <p className="text-brand-text text-sm md:text-base leading-relaxed">
            {t("subtitle") ||
              "Encuentra y conecta con los principales clusters especializados por región e industria."}
          </p>
        </div>

        <ClusterFilters
          clusters={clusters}
          filters={filters}
          shown={filteredClusters.length}
          onChange={(patch) => setFilters((current) => ({ ...current, ...patch }))}
          onClear={() => setFilters(EMPTY_CLUSTER_FILTERS)}
        />

        {filteredClusters.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-brand-text text-lg">{t("noResults")}</p>
            {filtering ? (
              <button
                type="button"
                onClick={() => setFilters(EMPTY_CLUSTER_FILTERS)}
                className="mt-4 rounded-full bg-brand-primary px-4 py-2 text-sm font-medium text-brand-on-primary hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40"
              >
                {t("filters.clear")}
              </button>
            ) : null}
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
                category={cluster.category}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
