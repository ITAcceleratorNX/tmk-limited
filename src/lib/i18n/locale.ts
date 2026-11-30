import type { Locale } from "./types";

/** URL locale codes. RU has no prefix; KZ and EN live under /kz and /en. */
export const locales: Locale[] = ["ru", "kz", "en"];
export const defaultLocale: Locale = "ru";

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value);
}

/** Value for <html lang> and hreflang: Kazakh is "kk" (ISO 639-1), not "kz". */
export const htmlLang: Record<Locale, string> = { ru: "ru", kz: "kk", en: "en" };

export const ogLocale: Record<Locale, string> = { ru: "ru_KZ", kz: "kk_KZ", en: "en_US" };

/** Every public page of the site (9 pages × 3 languages = 27 URLs). */
export const pagePaths = {
  home: "",
  about: "/about",
  projects: "/projects",
  workflow: "/workflow",
  valar: "/valar-group",
  technohorizon: "/tmk-technohorizon-llp",
  qaitadan: "/qaitadan-creative-partners",
  contacts: "/contacts",
  policy: "/policy",
} as const;

export type PageKey = keyof typeof pagePaths;

export const pageKeys = Object.keys(pagePaths) as PageKey[];

/** Public URL path of a page in a language: /about, /kz/about, /en/about. */
export function pagePath(page: PageKey, locale: Locale): string {
  const path = pagePaths[page];
  if (locale === defaultLocale) return path || "/";
  return `/${locale}${path}`;
}

/** Link to an anchor on the home page: /#uslugi, /kz#uslugi. */
export function homeAnchor(anchor: string, locale: Locale): string {
  return `${pagePath("home", locale)}#${anchor}`;
}
