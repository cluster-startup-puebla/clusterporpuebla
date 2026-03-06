"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/modules/cores/i18n/src/config/routing";

export default function Footer() {
  const t = useTranslations("Footer");

  const column1Links = t.raw("column1.links") as string[];
  const column2Links = t.raw("column2.links") as string[];
  const column3Links = t.raw("column3.links") as string[];
  const column4Links = t.raw("column4.links") as string[];

  return (
    <footer>
      <div>
        <div>
          <h4>{t("column1.title")}</h4>
          <ul>
            {column1Links.map((link, index) => (
              <li key={index}><Link href="#">{link}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{t("column2.title")}</h4>
          <ul>
            {column2Links.map((link, index) => (
              <li key={index}><Link href="#">{link}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{t("column3.title")}</h4>
          <ul>
            {column3Links.map((link, index) => (
              <li key={index}><Link href="#">{link}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{t("column4.title")}</h4>
          <ul>
            {column4Links.map((link, index) => (
              <li key={index}><a href="#" target="_blank" rel="noopener noreferrer">{link}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <p>{t("copyright")}</p>
      </div>
    </footer>
  );
}
