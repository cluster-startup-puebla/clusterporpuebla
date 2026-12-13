"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/modules/cores/i18n/src/config/routing";

const SUPPORT = [
  { href: "https://www.puebla.gob.mx/", key: "gobierno" },
  { href: "https://sedetra.puebla.gob.mx/", key: "sedetra" },
  { href: "https://www.puebla.gob.mx/", key: "cincoDeMayo" },
] as const;

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer id="contact" className="border-t border-brand-border bg-brand-card pb-8 pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="flex flex-col text-base font-bold leading-none md:text-lg">
          <span className="text-brand-primary">CLÚSTERES</span>
          <span className="text-brand-secondary">DE PUEBLA</span>
        </p>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-brand-text">{t("column1.description")}</p>
        <Link
          href="/#clusters"
          className="mt-4 inline-flex text-sm font-medium text-brand-primary hover:text-brand-secondary"
        >
          {t("directoryLink")}
        </Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-brand-text">{t("supportLabel")}</p>
        <ul className="mt-3 flex flex-col gap-2">
          {SUPPORT.map((item) => (
            <li key={item.key}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-brand-text hover:text-brand-primary"
              >
                {t(`support.${item.key}`)}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col items-center gap-2 border-t border-brand-border pt-8">
          <p className="text-center text-sm text-brand-text">
            {t("copyright", { year: new Date().getFullYear() })}
          </p>
          <p className="text-center text-xs text-brand-text">
            {t("madeBy")} <span aria-label="amor" role="img">❤️</span> {t("madeByConnector")}{" "}
            <a
              href="https://sabia.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-primary hover:text-brand-yellow"
            >
              sabia.dev
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
