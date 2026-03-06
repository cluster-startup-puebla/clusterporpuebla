"use client";

import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

export default function ClientLayout() {
  return (
    <>
      <LanguageSwitcher />
      <ThemeToggle />
    </>
  );
}
