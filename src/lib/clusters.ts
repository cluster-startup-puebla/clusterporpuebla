import clustersData from "@/data/clusters.json";
import {
  categoryOf,
  listingStatusOf,
  type ClusterCategory,
  type ListingStatus,
} from "@/lib/cluster-filters";

export type Contact = {
  role: string;
  name: string;
  phone: string;
  email: string;
};

export type Cluster = {
  id: number;
  name: string;
  legalName: string;
  logo: string;
  website: string;
  status: string;
  address: string;
  socials: string[];
  contacts: Contact[];
};

export type ClusterWithSlug = Cluster & {
  slug: string;
  category: ClusterCategory;
  listingStatus: ListingStatus;
};

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function getClusters(): Promise<ClusterWithSlug[]> {
  return (clustersData as Cluster[]).map((c) => ({
    ...c,
    slug: slugify(c.name),
    category: categoryOf(c.id),
    listingStatus: listingStatusOf(c.status),
  }));
}

export async function getClusterBySlug(slug: string): Promise<ClusterWithSlug | null> {
  const all = await getClusters();
  return all.find((c) => c.slug === slug) ?? null;
}
