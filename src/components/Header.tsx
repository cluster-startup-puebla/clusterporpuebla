"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/modules/cores/i18n/src/config/routing";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useState } from "react";

export default function Header() {
  const t = useTranslations("Navigation");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // We can hardcode or use translations, relying on existing or adding overrides if needed.
  // Using generic fallbacks if translation is missing since keys might change.

  return (
    <header className="sticky top-0 z-50 w-full bg-brand-card/95 backdrop-blur-md border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo-clusters-puebla.jpg"
                alt="Clúster por Puebla"
                width={44}
                height={44}
                className="rounded-lg"
                priority
              />
              <span className="font-bold text-xl text-brand-text-body tracking-tight">
                Clúster <span className="text-brand-primary">por</span> Puebla
              </span>
            </Link>
          </div>

          {/* Center Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="#home" className="text-brand-text hover:text-brand-primary font-medium transition-colors">{t("home")}</Link>
            <Link href="#directory" className="text-brand-text hover:text-brand-primary font-medium transition-colors">Colaboración</Link>
            <Link href="#clusters" className="text-brand-text hover:text-brand-primary font-medium transition-colors">{t("clusters")}</Link>
            <Link href="#contact" className="text-brand-text hover:text-brand-primary font-medium transition-colors">{t("contact")}</Link>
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
              className="md:hidden p-2 -mr-2 text-brand-text hover:text-brand-primary transition-colors focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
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
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-brand-background shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-4">
            <Link onClick={() => setIsMenuOpen(false)} href="#home" className="block text-brand-text hover:text-brand-primary font-medium transition-colors">{t("home")}</Link>
            <Link onClick={() => setIsMenuOpen(false)} href="#directory" className="block text-brand-text hover:text-brand-primary font-medium transition-colors">Colaboración</Link>
            <Link onClick={() => setIsMenuOpen(false)} href="#clusters" className="block text-brand-text hover:text-brand-primary font-medium transition-colors">{t("clusters")}</Link>
            <Link onClick={() => setIsMenuOpen(false)} href="#contact" className="block text-brand-text hover:text-brand-primary font-medium transition-colors">{t("contact")}</Link>
            
            {/* Mobile Toggles */}
            <div className="pt-4 mt-2 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Preferencias</span>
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
