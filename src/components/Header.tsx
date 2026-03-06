"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/modules/cores/i18n/src/config/routing";

export default function Header() {
  const t = useTranslations("Navigation");

  return (
    <header>
      <nav>
        <Link href="/">
          <span>Logo</span>
        </Link>
        <ul>
          <li><Link href="/">{t("home")}</Link></li>
          <li><Link href="/clusters">{t("clusters")}</Link></li>
          <li><Link href="/directory">{t("directory")}</Link></li>
          <li><Link href="/resources">{t("resources")}</Link></li>
          <li><Link href="/contact">{t("contact")}</Link></li>
        </ul>
        <button>{t("registerCompany")}</button>
      </nav>
    </header>
  );
}
