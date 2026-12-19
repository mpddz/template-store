"use client";

import { createContext, useContext } from "react";
import type { Locale } from "@/lib/i18n";

const LanguageContext = createContext<Locale>("id");

export function LanguageProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <LanguageContext.Provider value={locale}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLocale(): Locale {
  return useContext(LanguageContext);
}
