"use client";

import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <section>
      <h1>{t("title")}</h1>
      <p>{t("subtitle")}</p>
      <div>
        <input type="text" placeholder={t("searchPlaceholder")} />
        <button>{t("searchButton")}</button>
      </div>
      <div>
        <span>{t("badge1")}</span>
        <span>{t("badge2")}</span>
        <span>{t("badge3")}</span>
      </div>
      <div>
        <span>Image/Mockup</span>
      </div>
    </section>
  );
}
