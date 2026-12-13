"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { ClusterCategory } from "@/lib/cluster-filters";

interface ClusterCardProps {
  slug: string;
  name: string;
  legalName: string;
  logo: string;
  status: string;
  address: string;
  category: ClusterCategory;
}

function statusClasses(status: string): string {
  const s = status.toLowerCase();
  if (s.includes("inactivo") || s.includes("independiente") || s.includes("no constituido")) {
    return "text-brand-secondary bg-brand-primary/15";
  }
  if (s.includes("en proceso") || s.includes("subclúster") || s.includes("por confirmar")) {
    return "text-brand-secondary bg-brand-yellow/30";
  }
  return "text-brand-accent bg-brand-accent/10";
}

export default function ClusterCard({ slug, name, legalName, logo, status, address, category }: ClusterCardProps) {
  const t = useTranslations("Clusters");
  const tStatus = useTranslations("Status");
  const initial = name.charAt(0).toUpperCase();
  const statusLabel = ((): string => {
    try {
      return tStatus(status as never);
    } catch {
      return status;
    }
  })();

  return (
    <Link
      id={slug}
      href={`/cluster/${slug}`}
      className="scroll-mt-24 bg-brand-card rounded-3xl overflow-hidden border border-brand-border shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group block"
    >
      <div className="h-48 w-full bg-white relative flex items-center justify-center border-b border-brand-border">
        {logo ? (
          <Image
            src={logo}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, 320px"
            className="object-contain p-6"
            unoptimized
          />
        ) : (
          <div className="text-4xl font-bold text-brand-primary/40">{initial}</div>
        )}
        <div className={`absolute top-4 right-4 text-xs font-bold px-2 py-1 rounded-md backdrop-blur-sm ${statusClasses(status)}`}>
          {statusLabel}
        </div>
      </div>

      <div className="p-6">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-brand-secondary">
          {t(`filters.categories.${category}`)}
        </p>
        <h3 className="font-bold text-lg text-brand-text-body mb-1 group-hover:text-brand-primary transition-colors line-clamp-1">
          {name}
        </h3>
        <p className="text-brand-text text-xs line-clamp-2 mb-4 min-h-[2rem]">
          {legalName}
        </p>
        <div className="flex justify-between items-center border-t border-gray-50 dark:border-gray-800 pt-4">
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-xs text-brand-text">{t("location") || "Ubicación"}</span>
            <span className="font-semibold text-sm text-brand-text-body line-clamp-1">
              {address || "Puebla"}
            </span>
          </div>
          <span className="text-brand-accent group-hover:text-brand-primary font-medium text-sm transition-colors flex items-center gap-1 ml-3">
            {t("viewMore") || "Ver más"} &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
