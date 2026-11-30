"use client";

import { createContext, useContext, useMemo } from "react";
import { getTranslations, type Locale, type PageKey, type Translations } from "@/lib/i18n";

interface LanguageContextValue {
  locale: Locale;
  /** Current page — used by the language switcher and analytics. */
  page: PageKey;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/** Locale comes from the URL segment on the server, never from cookies or the browser. */
export function LanguageProvider({
  locale,
  page,
  children,
}: {
  locale: Locale;
  page: PageKey;
  children: React.ReactNode;
}) {
  const value = useMemo(() => ({ locale, page, t: getTranslations(locale) }), [locale, page]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
