"use client";

import { useTranslations } from "next-intl";

export default function CTA() {
  const t = useTranslations("CTA");

  return (
    <section>
      <h2>{t("title")}</h2>
      <p>{t("description")}</p>
      <button>{t("button")}</button>
    </section>
  );
}
