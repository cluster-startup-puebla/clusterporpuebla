"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/modules/cores/i18n/src/config/routing";
import { ChangeEvent, useTransition } from "react";

const locales = ['es', 'en'];

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const onSelectChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = event.target.value;
    
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <div className="relative inline-block">
      <select
        value={locale}
        onChange={onSelectChange}
        disabled={isPending}
        className="appearance-none pl-4 pr-10 py-2 rounded-full border border-gray-200 bg-white dark:bg-gray-800 dark:border-gray-700 text-brand-text hover:border-brand-primary hover:text-brand-primary transition-all cursor-pointer font-medium text-sm outline-none focus:ring-2 focus:ring-brand-primary/20"
      >
        {locales.map((loc) => (
          <option key={loc} value={loc}>
            {loc === 'es' ? '🇲🇽 ES' : '🇺🇸 EN'}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
