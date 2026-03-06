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
    <div className="fixed top-4 right-4 z-50">
      <select
        value={locale}
        onChange={onSelectChange}
        disabled={isPending}
        className="px-3 py-2 rounded border bg-white dark:bg-zinc-800 dark:border-zinc-600"
      >
        {locales.map((loc) => (
          <option key={loc} value={loc}>
            {loc === 'es' ? 'Español' : 'English'}
          </option>
        ))}
      </select>
    </div>
  );
}
