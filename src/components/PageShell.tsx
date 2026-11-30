"use client";

import { ContactClicks } from "@/components/ContactClicks";
import { ContactPopupProvider } from "@/components/ContactPopupProvider";
import { CookieConsent } from "@/components/CookieConsent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LanguageProvider } from "@/components/LanguageProvider";
import type { Locale, PageKey } from "@/lib/i18n";

/** Common frame of every page: language context, header, footer, lead popup, cookie banner. */
export function PageShell({
  locale,
  page,
  hero = false,
  children,
}: {
  locale: Locale;
  page: PageKey;
  /** Page starts with a full-bleed photo: header is transparent until scrolled. */
  hero?: boolean;
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider locale={locale} page={page}>
      <ContactPopupProvider>
        <Header hero={hero} />
        {children}
        <Footer />
        <CookieConsent />
        <ContactClicks />
      </ContactPopupProvider>
    </LanguageProvider>
  );
}
