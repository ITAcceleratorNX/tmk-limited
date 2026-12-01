import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import { htmlLang, isLocale, locales } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import "../globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/**
 * Noto Sans is self-hosted (public/fonts/noto-sans, @font-face in globals.css) so builds never
 * depend on fonts.googleapis.com. It carries the Kazakh letters Gilroy lacks (ә, ғ, қ, ң, ө, ұ, ү, һ, і)
 * and is the main face on /kz, so preload its Cyrillic files there.
 */
const notoKazakhFiles = ["/fonts/noto-sans/noto-sans-cyrillic.woff2", "/fonts/noto-sans/noto-sans-cyrillic-ext.woff2"];

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  // Gold tile + navy wordmark: readable on dark and light browser tabs.
  icons: {
    icon: [
      { url: "/images/tmk/logo/favicon.svg", type: "image/svg+xml" },
      { url: "/images/tmk/logo/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: { url: "/images/tmk/logo/apple-touch-icon.png", sizes: "180x180" },
  },
  verification: { yandex: "fd13558b83af7e9e" },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (locale === "kz") {
    for (const href of notoKazakhFiles) preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }

  return (
    <html lang={htmlLang[locale]} className={`h-full${locale === "kz" ? " locale-kz" : ""}`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
