"use client";

import { NextIntlClientProvider } from "next-intl";
import { ThemeProvider } from "./ThemeProvider";

export default function Providers({
  children,
  messages
}: {
  children: React.ReactNode;
  messages: any;
}) {
  return (
    <ThemeProvider>
      <NextIntlClientProvider messages={messages}>
        {children}
      </NextIntlClientProvider>
    </ThemeProvider>
  );
}
