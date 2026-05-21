"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link, usePathname } from "@/modules/cores/i18n/src/config/routing";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS: { href: string; key: "home" | "directory" | "clusters" | "contact" }[] = [
  { href: "/#home", key: "home" },
  { href: "/#directory", key: "directory" },
  { href: "/#clusters", key: "clusters" },
  { href: "/#contact", key: "contact" },
];

export default function Header() {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Close menu on outside click / tap
  useEffect(() => {
    if (!isMenuOpen) return;
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (menuRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      setIsMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[padding] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
        scrolled ? "pt-4" : "pt-0"
      }`}
    >
      <div
        className={`transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          scrolled
            ? "max-w-6xl mx-auto rounded-full bg-brand-card/90 backdrop-blur-md border border-brand-border shadow-lg px-5 sm:px-7"
            : "w-full bg-brand-card/95 backdrop-blur-md border-b border-brand-border px-4 sm:px-6 lg:px-8"
        }`}
      >
        <div
          className={`flex justify-between items-center mx-auto transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            scrolled ? "h-14 max-w-none" : "h-20 max-w-7xl"
          }`}
        >
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo-clusters-puebla.jpg"
                alt="Clústeres de Puebla"
                width={44}
                height={44}
                className={`rounded-lg transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  scrolled ? "w-8 h-8" : "w-11 h-11"
                }`}
                priority
              />
              <span
                className={`flex flex-col font-bold tracking-tight leading-none transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  scrolled ? "text-sm" : "text-base md:text-lg"
                }`}
              >
                <span className="text-brand-primary">CLÚSTERES</span>
                <span className="text-brand-secondary">DE PUEBLA</span>
              </span>
            </Link>
          </div>

          {/* Center Navigation */}
          <nav className="hidden md:flex space-x-8">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.key}
                href={l.href}
                className="text-brand-text hover:text-brand-primary font-medium transition-colors"
              >
                {l.key === "directory" ? "Colaboración" : t(l.key)}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Desktop Toggles */}
            <div className="hidden md:flex items-center gap-3">
              <ThemeToggle />
              <LanguageSwitcher />
            </div>

            {/* Mobile Menu Button */}
            <button
              ref={buttonRef}
              className="md:hidden p-2 -mr-2 text-brand-text hover:text-brand-primary transition-colors focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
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
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          ref={menuRef}
          className={`md:hidden mx-auto border border-brand-border bg-brand-card shadow-lg transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            scrolled ? "max-w-6xl mt-2 rounded-3xl" : "w-full"
          }`}
        >
          <div className="px-4 pt-2 pb-6 space-y-4">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.key}
                href={l.href}
                onClick={() => setIsMenuOpen(false)}
                className="block text-brand-text hover:text-brand-primary font-medium transition-colors"
              >
                {l.key === "directory" ? "Colaboración" : t(l.key)}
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
