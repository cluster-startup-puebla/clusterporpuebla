"use client";

import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  CLUSTER_CATEGORIES,
  LISTING_STATUSES,
  filterClusters,
  hasActiveFilters,
  type ClusterCategory,
  type ClusterFilterState,
  type FilterableCluster,
  type ListingStatus,
} from "@/lib/cluster-filters";

type FilterOption<T extends string> = {
  value: T | "all";
  label: string;
  count: number;
};

interface ClusterFiltersProps<T extends FilterableCluster> {
  clusters: T[];
  filters: ClusterFilterState;
  shown: number;
  onChange: (patch: Partial<ClusterFilterState>) => void;
  onClear: () => void;
}

export default function ClusterFilters<T extends FilterableCluster>({
  clusters,
  filters,
  shown,
  onChange,
  onClear,
}: ClusterFiltersProps<T>) {
  const t = useTranslations("Clusters");
  const active = hasActiveFilters(filters);

  const typeOptions: FilterOption<ClusterCategory>[] = [
    { value: "all", label: t("filters.all"), count: countWith(clusters, filters, { category: "all" }) },
    ...CLUSTER_CATEGORIES.map((value) => ({
      value,
      label: t(`filters.categories.${value}`),
      count: countWith(clusters, filters, { category: value }),
    })),
  ];

  const statusOptions: FilterOption<ListingStatus>[] = [
    { value: "all", label: t("filters.all"), count: countWith(clusters, filters, { status: "all" }) },
    ...LISTING_STATUSES.map((value) => ({
      value,
      label: t(`filters.statuses.${value}`),
      count: countWith(clusters, filters, { status: value }),
    })),
  ];

  return (
    <div className="mb-10 rounded-3xl border border-brand-border bg-brand-card p-4 shadow-sm sm:p-6">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-brand-text"
          aria-hidden
        />
        <input
          type="search"
          value={filters.query}
          onChange={(event) => onChange({ query: event.target.value })}
          onKeyDown={(event) => {
            if (event.key === "Escape" && filters.query) {
              event.preventDefault();
              onChange({ query: "" });
            }
          }}
          placeholder={t("filters.searchPlaceholder")}
          aria-label={t("filters.searchLabel")}
          autoComplete="off"
          className="w-full rounded-full border border-brand-border bg-brand-muted py-3 pl-11 pr-11 text-sm text-brand-text-body outline-none placeholder:text-brand-text/70 focus-visible:ring-2 focus-visible:ring-brand-primary/40 [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
        />
        {filters.query ? (
          <button
            type="button"
            onClick={() => onChange({ query: "" })}
            aria-label={t("filters.clearSearch")}
            className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-brand-text hover:bg-brand-background hover:text-brand-text-body focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40"
          >
            <X className="size-4" aria-hidden />
          </button>
        ) : null}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <FilterGroup
          label={t("filters.type")}
          value={filters.category}
          options={typeOptions}
          onChange={(category) => onChange({ category })}
        />
        <FilterGroup
          label={t("filters.status")}
          hint={t("filters.statusHint")}
          value={filters.status}
          options={statusOptions}
          onChange={(status) => onChange({ status })}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-brand-border pt-4">
        <p className="text-sm text-brand-text" aria-live="polite">
          {t("filters.resultCount", { shown, total: clusters.length })}
        </p>
        {active ? (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-brand-primary hover:bg-brand-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40"
          >
            <X className="size-3.5" aria-hidden />
            {t("filters.clear")}
          </button>
        ) : null}
      </div>
    </div>
  );
}

function countWith<T extends FilterableCluster>(
  clusters: T[],
  filters: ClusterFilterState,
  patch: Partial<ClusterFilterState>,
): number {
  return filterClusters(clusters, { ...filters, ...patch }).length;
}

function FilterGroup<T extends string>({
  label,
  hint,
  value,
  options,
  onChange,
}: {
  label: string;
  hint?: string;
  value: T | "all";
  options: FilterOption<T>[];
  onChange: (value: T | "all") => void;
}) {
  return (
    <div>
      <p id={`${label}-label`} className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-text">
        {label}
      </p>
      <div className="flex flex-wrap gap-2" role="group" aria-labelledby={`${label}-label`}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(option.value)}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 ${
                selected
                  ? "border-brand-primary bg-brand-primary text-brand-on-primary"
                  : "border-brand-border bg-brand-background text-brand-text-body hover:border-brand-secondary/40"
              } ${option.count === 0 && !selected ? "opacity-50" : ""}`}
            >
              <span>{option.label}</span>
              <span className={selected ? "text-brand-on-primary/70" : "text-brand-text"}>{option.count}</span>
            </button>
          );
        })}
      </div>
      {hint ? <p className="mt-2 text-xs leading-relaxed text-brand-text">{hint}</p> : null}
    </div>
  );
}
