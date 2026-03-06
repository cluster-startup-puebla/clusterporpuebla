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
    <div className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
      {/* Top Banner Image Placeholder */}
      <div className="h-48 w-full bg-brand-primary/10 dark:bg-gray-800 relative">
        {/* Placeholder Badge top right */}
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 text-brand-primary text-xs font-bold px-2 py-1 rounded-md backdrop-blur-sm">
          {companies} {t("companies") || "Empresas"}
        </div>
        
        {/* Avatar/Logo overlapping bottom left */}
        <div className="absolute -bottom-6 left-6 w-16 h-16 bg-white dark:bg-gray-800 rounded-xl shadow-md border-4 border-white dark:border-gray-900 flex items-center justify-center text-xl overflow-hidden p-1">
          <div className="w-full h-full bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-brand-text">C</div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 pt-10">
        <h3 className="font-bold text-lg text-brand-text-body mb-1 group-hover:text-brand-primary transition-colors line-clamp-1">{name}</h3>
        
        {/* Stars Placeholder */}
        <div className="flex text-yellow-400 text-xs mb-3">
          ★★★★★
        </div>

        <p className="text-brand-text text-xs line-clamp-2 mb-4">
          {description}
        </p>

        {/* Footer info (matches price area in design) */}
        <div className="flex justify-between items-center mt-auto border-t border-gray-50 dark:border-gray-800 pt-4">
          <div className="flex flex-col">
            <span className="text-xs text-brand-text">{t("location") || "Región"}</span>
            <span className="font-semibold text-sm text-brand-text-body">{location}</span>
          </div>
          <button className="text-brand-accent hover:text-brand-primary font-medium text-sm transition-colors cursor-pointer flex items-center gap-1">
            {t("viewMore") || "Ver más"} &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
