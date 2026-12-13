"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import Collaborators from "@/components/Collaborators";
import ClustersGrid from "@/components/ClustersGrid";
import CTA from "@/components/CTA";
import { EMPTY_CLUSTER_FILTERS, type ClusterFilterState } from "@/lib/cluster-filters";
import type { ClusterWithSlug } from "@/lib/clusters";

export default function HomeExperience({ clusters }: { clusters: ClusterWithSlug[] }) {
  const [filters, setFilters] = useState<ClusterFilterState>(EMPTY_CLUSTER_FILTERS);

  function applyQuery(query: string) {
    setFilters((current) => ({ ...current, query }));
    document.getElementById("clusters")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <main>
      <Hero
        clusters={clusters}
        query={filters.query}
        onQueryChange={(query) => setFilters((current) => ({ ...current, query }))}
        onSubmitQuery={applyQuery}
      />
      <Collaborators />
      <ClustersGrid
        clusters={clusters}
        filters={filters}
        onChange={(patch) => setFilters((current) => ({ ...current, ...patch }))}
        onClear={() => setFilters(EMPTY_CLUSTER_FILTERS)}
      />
      <CTA />
    </main>
  );
}
