/**
 * Facets for the public cluster directory.
 *
 * Category is economic vocation.
 * Listing status maps every source status onto the three public filters:
 * Independiente → independiente, En proceso → en proceso,
 * and Activo, Inactivo, and Subclúster → constituido.
 */

export const CLUSTER_CATEGORIES = ["transformacion", "servicio", "turismo"] as const;
export type ClusterCategory = (typeof CLUSTER_CATEGORIES)[number];

export const LISTING_STATUSES = ["constituido", "independiente", "en_proceso"] as const;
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
  category: ClusterCategory;
  listingStatus: ListingStatus;
};

const CATEGORY_BY_ID: Record<number, ClusterCategory> = {
  1: "transformacion", // Agroalimentario
  2: "servicio", // Arte y Cultura
  3: "transformacion", // Automotriz
  4: "transformacion", // Construcción
  5: "servicio", // Economía Creativa
  6: "servicio", // Educación y Talento
  7: "transformacion", // Energético
  8: "transformacion", // Mármol y Ónix
  9: "transformacion", // Metalmecánica
  10: "transformacion", // Mezcal y Agave
  11: "transformacion", // Mueble y Madera
  12: "transformacion", // Plásticos
  13: "transformacion", // Química Farmacéutica
  14: "turismo", // Vive Puebla
  15: "servicio", // Startups
  16: "servicio", // TIC
  17: "transformacion", // Textil
  18: "turismo", // Atlixco
  19: "turismo", // Chignahuapan-Zacatlán
  20: "turismo", // Cholula
  21: "turismo", // Sierra Nororiental
  22: "turismo", // Xicotepec
  23: "turismo", // Centro de Puebla
  24: "turismo", // Turismo Médico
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
  if (value === "independiente") return "independiente";
  if (value === "en proceso") return "en_proceso";
  return "constituido";
}

export function hasActiveFilters(filters: ClusterFilterState): boolean {
  return (
    filters.query.trim() !== "" ||
    filters.category !== "all" ||
    filters.status !== "all"
  );
}

export function filterClusters<T extends FilterableCluster>(
  clusters: T[],
  filters: ClusterFilterState,
): T[] {
  const query = fold(filters.query.trim());

  return clusters.filter((cluster) => {
    if (query) {
      const haystack = fold(`${cluster.name} ${cluster.legalName}`);
      if (!haystack.includes(query)) return false;
    }
    if (filters.category !== "all" && cluster.category !== filters.category) return false;
    if (filters.status !== "all" && cluster.listingStatus !== filters.status) return false;
    return true;
  });
}
