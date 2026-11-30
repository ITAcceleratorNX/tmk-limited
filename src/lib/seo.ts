import type { Metadata } from "next";
import { IS_STAGING } from "@/lib/analytics";
import {
  getTranslations,
  htmlLang,
  locales,
  ogLocale,
  pagePath,
  type Locale,
  type PageKey,
} from "@/lib/i18n";
import { companyLinks, siteConfig, tmkImages } from "@/lib/site";

/**
 * Date of the last real content change per page (sitemap lastmod).
 * Update the date when a page's text changes — not on every build.
 */
export const pageUpdatedAt: Record<PageKey, string> = {
  home: "2026-11-27",
  about: "2026-11-27",
  projects: "2026-11-27",
  workflow: "2026-11-27",
  valar: "2026-11-27",
  technohorizon: "2026-11-27",
  qaitadan: "2026-11-27",
  contacts: "2026-11-27",
  policy: "2026-11-27",
};

export function absoluteUrl(path: string) {
  return `${siteConfig.url}${path === "/" ? "/" : path}`;
}

/** hreflang map: ru, kk, en, x-default (= Russian). */
export function languageAlternates(page: PageKey): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of locales) languages[htmlLang[locale]] = absoluteUrl(pagePath(page, locale));
  languages["x-default"] = absoluteUrl(pagePath(page, "ru"));
  return languages;
}

export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const { title, description } = getTranslations(locale).meta[page];
  const url = absoluteUrl(pagePath(page, locale));

  return {
    // Absolute title: no automatic "— TMK Limited" suffix (TZ 5.4).
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(page),
    },
    openGraph: {
      title,
      description,
      url,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      type: "website",
      siteName: siteConfig.name,
      images: [{ url: `${siteConfig.url}/opengraph-image`, width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`${siteConfig.url}/opengraph-image`] },
    robots: IS_STAGING ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export function organizationJsonLd(locale: Locale) {
  const t = getTranslations(locale);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legal.nameLatin,
    alternateName: ["TMK Limited LLP", "ТМК Лимитед"],
    description:
      "Казахстанский холдинг: коммерческая недвижимость (Workflow, Extra Space), IT-решения (TMK TechnoHorizon), маркетинг и продакшн (Qaitadan). Алматы и Астана.",
    url: `${siteConfig.url}/`,
    logo: `${siteConfig.url}${tmkImages.logo}`,
    email: siteConfig.email,
    telephone: siteConfig.phoneSchema,
    address: {
      "@type": "PostalAddress",
      streetAddress: "ул. Елебекова, 10/1",
      addressLocality: "Алматы",
      postalCode: siteConfig.postalCode,
      addressCountry: "KZ",
    },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "БИН",
      value: siteConfig.legal.bin,
    },
    sameAs: [siteConfig.instagram],
    subOrganization: [
      { "@type": "Organization", name: t.companies.workflow.name, url: companyLinks.workflow.site },
      {
        "@type": "Organization",
        name: "Valar Group",
        brand: { "@type": "Brand", name: "Extra Space" },
        url: companyLinks.extraspace.site,
      },
      { "@type": "Organization", name: "TMK TechnoHorizon", url: companyLinks.technohorizon.site },
      { "@type": "Organization", name: "Qaitadan Creative Partners", sameAs: [companyLinks.qaitadan.site] },
    ],
  };
}

export interface Crumb {
  name: string;
  page: PageKey;
}

/** BreadcrumbList matching the visible breadcrumbs of a page. */
export function breadcrumbJsonLd(locale: Locale, crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(pagePath(crumb.page, locale)),
    })),
  };
}

/** Visible breadcrumb trail for each inner page (same data feeds the JSON-LD). */
export function crumbsFor(locale: Locale, page: PageKey): Crumb[] {
  const t = getTranslations(locale);
  const home: Crumb = { name: t.nav.home, page: "home" };
  const projects: Crumb = { name: t.nav.projects, page: "projects" };
  switch (page) {
    case "home":
      return [home];
    case "about":
      return [home, { name: t.nav.about, page }];
    case "projects":
      return [home, projects];
    case "contacts":
      return [home, { name: t.nav.contacts, page }];
    case "policy":
      return [home, { name: t.nav.policy, page }];
    case "workflow":
    case "valar":
    case "technohorizon":
    case "qaitadan":
      return [home, projects, { name: t.companies[page].name, page }];
  }
}
