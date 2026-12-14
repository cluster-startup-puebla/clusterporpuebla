"use client";

import { useTranslations } from "next-intl";
import { councilContact } from "@/data/contact";

export default function ContactSection() {
  const t = useTranslations("Contact");

  return (
    <section id="contact" className="scroll-mt-24 border-t border-brand-border bg-brand-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-brand-text-body md:text-4xl">{t("title")}</h2>
        <ul className="mt-6 flex flex-col gap-3">
          <li>
            <a
              href={`mailto:${councilContact.email}`}
              className="text-lg text-brand-primary hover:text-brand-secondary"
            >
              {councilContact.email}
            </a>
          </li>
          <li>
            <a href={councilContact.phoneHref} className="text-lg text-brand-text-body hover:text-brand-primary">
              {councilContact.phoneDisplay}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
