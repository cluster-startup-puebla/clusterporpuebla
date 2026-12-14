import clustersData from "@/data/clusters.json";
import {
  categoryOf,
  isListedCluster,
  listingStatusOf,
  type ClusterCategory,
  type ListingStatus,
} from "@/lib/cluster-filters";
import { memberPhonesVisible, withoutMemberPhones } from "@/lib/member-phones";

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
  searchTerms?: string[];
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
  const showPhones = memberPhonesVisible(process.env.SHOW_MEMBER_PHONES);
  return (clustersData as Cluster[]).filter((c) => isListedCluster(c.status)).map((c) => {
    const cluster = {
      ...c,
      slug: slugify(c.name),
      category: categoryOf(c.id),
      listingStatus: listingStatusOf(c.status),
    };
    return showPhones ? cluster : withoutMemberPhones(cluster);
  });
}

export async function getClusterBySlug(slug: string): Promise<ClusterWithSlug | null> {
  const all = await getClusters();
  return all.find((c) => c.slug === slug) ?? null;
}
