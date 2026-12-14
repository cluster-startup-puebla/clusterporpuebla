/**
 * Public facets for the directory.
 * Sector is the economic vocation (industria / servicios / turismo).
 * Situación is who can be contacted. Subclúster en Agro stays Activo
 * in the filter; the card still shows the source status.
 */

export const CLUSTER_CATEGORIES = ["transformacion", "servicio", "turismo"] as const;
export type ClusterCategory = (typeof CLUSTER_CATEGORIES)[number];

export const LISTING_STATUSES = ["activo", "inactivo", "independiente", "en_proceso"] as const;
export type ListingStatus = (typeof LISTING_STATUSES)[number];

export type ClusterFilterState = {
  query: string;
  category: ClusterCategory | "all";
  status: ListingStatus | "all";
};

export const EMPTY_CLUSTER_FILTERS: ClusterFilterState = {
  query: "",
  category: "all",
  status: "all",
};

export type FilterableCluster = {
  name: string;
  legalName: string;
  address: string;
  category: ClusterCategory;
  listingStatus: ListingStatus;
  searchTerms?: string[];
};

const CATEGORY_BY_ID: Record<number, ClusterCategory> = {
  1: "transformacion",
  2: "servicio",
  3: "transformacion",
  4: "transformacion",
  5: "servicio",
  6: "servicio",
  7: "transformacion",
  8: "transformacion",
  9: "transformacion",
  10: "transformacion",
  11: "transformacion",
  12: "transformacion",
  13: "transformacion",
  14: "turismo",
  15: "servicio",
  16: "servicio",
  17: "transformacion",
  18: "turismo",
  19: "turismo",
  20: "turismo",
  21: "turismo",
  22: "turismo",
  23: "turismo",
  24: "turismo",
};

const DIACRITICS = /\p{Diacritic}/gu;

export function fold(value: string): string {
  return value.normalize("NFD").replace(DIACRITICS, "").toLowerCase();
}

function mapped<T>(table: Record<number, T>, id: number, label: string): T {
  const value = table[id];
  if (value === undefined) {
    throw new Error(`Missing ${label} for cluster ${id}`);
  }
  return value;
}

export function categoryOf(id: number): ClusterCategory {
  return mapped(CATEGORY_BY_ID, id, "category");
}

export function listingStatusOf(status: string): ListingStatus {
  const value = status.trim().toLowerCase();
  if (value === "activo" || value === "subclúster en agro") return "activo";
  if (value === "inactivo") return "inactivo";
  if (value === "independiente") return "independiente";
  if (value === "en proceso") return "en_proceso";
  throw new Error(`Unknown cluster status: ${status}`);
}

/** Public directory lists clusters whose source status is Activo. */
export function isListedCluster(status: string): boolean {
  return status.trim().toLowerCase() === "activo";
}

export function hasActiveFilters(filters: ClusterFilterState): boolean {
  return (
    filters.query.trim() !== "" ||
    filters.category !== "all" ||
    filters.status !== "all"
  );
}

/** Query must start a word, so "cultura" misses "agricultura" and "tic" misses "plásticos". */
function matchesAtWordStart(haystack: string, query: string): boolean {
  let from = 0;
  while (from <= haystack.length - query.length) {
    const at = haystack.indexOf(query, from);
    if (at === -1) return false;
    const startsWord = at === 0 || !/[a-z0-9]/.test(haystack[at - 1] ?? "");
    if (startsWord) return true;
    from = at + 1;
  }
  return false;
}

export function filterClusters<T extends FilterableCluster>(
  clusters: T[],
  filters: ClusterFilterState,
): T[] {
  const query = fold(filters.query.trim());

  return clusters.filter((cluster) => {
    if (query) {
      const terms = cluster.searchTerms?.join(" ") ?? "";
      const haystack = fold(`${cluster.name} ${cluster.legalName} ${cluster.address} ${terms}`);
      if (!matchesAtWordStart(haystack, query)) return false;
    }
    if (filters.category !== "all" && cluster.category !== filters.category) return false;
    if (filters.status !== "all" && cluster.listingStatus !== filters.status) return false;
    return true;
  });
}
