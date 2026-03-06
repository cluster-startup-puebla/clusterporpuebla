"use client";

import { useTranslations } from "next-intl";

export default function Collaborators() {
  const t = useTranslations("Collaborators");

  return (
    <section>
      <h2>{t("title")}</h2>
      <p>{t("subtitle")}</p>
      
      <div>
        <div>
          <span>🏛️</span>
          <h3>{t("feature1.title")}</h3>
          <p>{t("feature1.description")}</p>
        </div>

        <div>
          <span>📊</span>
          <h3>{t("feature2.title")}</h3>
          <p>{t("feature2.description")}</p>
          <a href={t("feature2.link")} target="_blank" rel="noopener noreferrer">
            {t("feature2.title")}
          </a>
        </div>

        <div>
          <span>🤝</span>
          <h3>{t("feature3.title")}</h3>
          <p>{t("feature3.description")}</p>
        </div>
      </div>
    </section>
  );
}
