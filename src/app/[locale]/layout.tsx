import type { Metadata, Viewport } from "next";
import { Noto_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { htmlLang, isLocale, locales } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import "../globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Full Kazakh Cyrillic (ә, ғ, қ, ң, ө, ұ, ү, һ, і) — Gilroy misses these glyphs */
const notoSans = Noto_Sans({
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-sans",
  display: "swap",
});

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

  return (
    <html lang={htmlLang[locale]} className={`h-full ${notoSans.variable}${locale === "kz" ? " locale-kz" : ""}`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
