"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/modules/cores/i18n/src/config/routing";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS: { href: string; key: "home" | "collaboration" | "clusters" | "governance" | "contact" }[] = [
  { href: "/#home", key: "home" },
  { href: "/#directory", key: "collaboration" },
  { href: "/#clusters", key: "clusters" },
  { href: "/gobernanza", key: "governance" },
  { href: "/#contact", key: "contact" },
];

export default function Header() {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const isMenuOpen = openPath === pathname;
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (menuRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      setOpenPath(null);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border bg-brand-card/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex-shrink-0 flex items-center gap-2">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex flex-col text-base font-bold tracking-tight leading-none">
              <span className="text-brand-primary">CLÚSTERES</span>
              <span className="text-brand-secondary">DE PUEBLA</span>
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex space-x-8">
          {NAV_LINKS.map((l) => {
            const current = l.href === pathname;
            return (
              <Link
                key={l.key}
                href={l.href}
                aria-current={current ? "page" : undefined}
                className={`font-medium transition-colors hover:text-brand-primary ${current ? "text-brand-primary" : "text-brand-text"}`}
              >
                {t(l.key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <LanguageSwitcher />
          </div>

          <button
            ref={buttonRef}
            className="md:hidden p-2 -mr-2 text-brand-text hover:text-brand-primary transition-colors focus:outline-none"
            onClick={() => setOpenPath(isMenuOpen ? null : pathname)}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          ref={menuRef}
          className="md:hidden w-full border-t border-brand-border bg-brand-card"
        >
          <div className="px-4 pt-2 pb-6 space-y-4">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.key}
                href={l.href}
                onClick={() => setOpenPath(null)}
                aria-current={l.href === pathname ? "page" : undefined}
                className={`block font-medium transition-colors hover:text-brand-primary ${l.href === pathname ? "text-brand-primary" : "text-brand-text"}`}
              >
                {t(l.key)}
              </Link>
            ))}

            <div className="pt-4 mt-2 border-t border-brand-border flex items-center justify-between">
              <span className="text-sm font-medium text-brand-text">Preferencias</span>
              <div className="flex items-center gap-3">
                <ThemeToggle />
                <LanguageSwitcher />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
