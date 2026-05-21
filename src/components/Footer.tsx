"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/modules/cores/i18n/src/config/routing";

export default function Footer() {
  const t = useTranslations("Footer");

  const column2Links = t.raw("column2.links") as string[];
  const column3Links = t.raw("column3.links") as string[];

  return (
    <footer id="contact" className="bg-brand-card border-t border-brand-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-lg text-brand-text-body mb-4">{t("column1.title") || "Home"}</h4>
            <div className="pr-8">
              <div className="flex items-center gap-3 mb-3">
                <Image
                  src="/logo-clusters-puebla.jpg"
                  alt="Clústeres de Puebla"
                  width={40}
                  height={40}
                  className="rounded-lg"
                />
                <div className="flex flex-col font-bold text-base md:text-lg leading-none">
                  <span className="text-brand-primary">CLÚSTERES</span>
                  <span className="text-brand-secondary">DE PUEBLA</span>
                </div>
              </div>
              <p className="text-brand-text text-sm leading-relaxed mb-6">
                {t("column1.description")}
              </p>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-bold text-lg text-brand-text-body mb-4">{t("column2.title") || "Categorías"}</h4>
            <ul className="space-y-3 block">
              {column2Links.map((link, index) => (
                <li key={index}>
                  <Link href="#" className="text-brand-text hover:text-brand-primary transition-colors text-sm">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg text-brand-text-body mb-4">{t("column3.title") || "Información"}</h4>
            <ul className="space-y-3 block">
              {column3Links.map((link, index) => (
                <li key={index}>
                  <Link href="#" className="text-brand-text hover:text-brand-primary transition-colors text-sm">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg text-brand-text-body mb-4">{t("column4.title") || "Login"}</h4>
            <div className="flex gap-4">
              {/* Social Icons Placeholders */}
              <a href="#" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-brand-text hover:bg-brand-primary hover:text-white transition-all">f</a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-brand-text hover:bg-brand-primary hover:text-white transition-all">x</a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-brand-text hover:bg-brand-primary hover:text-white transition-all">in</a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-center gap-2 pt-8 border-t border-gray-100 dark:border-gray-800">
          <p className="text-sm text-gray-400 text-center">
            {t("copyright", { year: new Date().getFullYear() })}
          </p>
          <p className="text-xs text-gray-400 text-center">
            {t("madeBy")} <span aria-label="amor" role="img">❤️</span> {t("madeByConnector")}{" "}
            <a
              href="https://sabia.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-500 hover:text-orange-600 font-semibold transition-colors"
            >
              sabia.dev
            </a>
          </p>
        </div>
        
      </div>
    </footer>
  );
}
