"use client";

import { useTranslations } from "next-intl";
import ClusterCard from "./ClusterCard";

const clusters = [
  { id: 1, name: "Cluster 1", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 45 },
  { id: 2, name: "Cluster 2", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 32 },
  { id: 3, name: "Cluster 3", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 28 },
  { id: 4, name: "Cluster 4", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 51 },
  { id: 5, name: "Cluster 5", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 39 },
  { id: 6, name: "Cluster 6", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 42 },
  { id: 7, name: "Cluster 7", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 36 },
  { id: 8, name: "Cluster 8", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 29 },
  { id: 9, name: "Cluster 9", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 44 },
  { id: 10, name: "Cluster 10", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 38 },
  { id: 11, name: "Cluster 11", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 27 },
  { id: 12, name: "Cluster 12", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 33 },
  { id: 13, name: "Cluster 13", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 41 },
  { id: 14, name: "Cluster 14", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 35 },
  { id: 15, name: "Cluster 15", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 48 },
  { id: 16, name: "Cluster 16", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 31 },
  { id: 17, name: "Cluster 17", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 26 },
  { id: 18, name: "Cluster 18", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 40 },
  { id: 19, name: "Cluster 19", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 37 },
  { id: 20, name: "Cluster 20", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 43 },
  { id: 21, name: "Cluster 21", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 30 },
  { id: 22, name: "Cluster 22", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 34 },
  { id: 23, name: "Cluster 23", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 39 },
  { id: 24, name: "Cluster 24", description: "Descripción breve del cluster y su especialización industrial", location: "Región Puebla", companies: 46 },
];

export default function ClustersGrid() {
  const t = useTranslations("Clusters");

  return (
    <section>
      <h2>{t("title")}</h2>
      <p>{t("subtitle")}</p>
      <div>
        {clusters.map((cluster) => (
          <ClusterCard
            key={cluster.id}
            name={cluster.name}
            description={cluster.description}
            location={cluster.location}
            companies={cluster.companies}
          />
        ))}
      </div>
    </section>
  );
}
