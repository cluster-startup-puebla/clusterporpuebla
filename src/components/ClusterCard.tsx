"use client";

import { useTranslations } from "next-intl";

interface ClusterCardProps {
  name: string;
  description: string;
  location: string;
  companies: number;
}

export default function ClusterCard({ name, description, location, companies }: ClusterCardProps) {
  const t = useTranslations("Clusters");

  return (
    <div>
      <div>
        <span>Logo</span>
      </div>
      <h3>{name}</h3>
      <p>{description}</p>
      <p>{t("location")}: {location}</p>
      <p>{companies} {t("companies")}</p>
      <div>
        <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
        <a href="#" target="_blank" rel="noopener noreferrer">Twitter</a>
        <a href="#" target="_blank" rel="noopener noreferrer">Web</a>
      </div>
      <button>{t("viewMore")}</button>
    </div>
  );
}
