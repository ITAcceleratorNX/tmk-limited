import type { MetadataRoute } from "next";
import { locales, pageKeys, pagePath } from "@/lib/i18n";
import { absoluteUrl, languageAlternates, pageUpdatedAt } from "@/lib/seo";

/** 9 pages × 3 languages = 27 URLs, each with hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  return pageKeys.flatMap((page) =>
    locales.map((locale) => ({
      url: absoluteUrl(pagePath(page, locale)),
      lastModified: pageUpdatedAt[page],
      changeFrequency: page === "policy" ? ("yearly" as const) : ("monthly" as const),
      priority: page === "home" ? 1 : page === "policy" ? 0.3 : 0.8,
      alternates: { languages: languageAlternates(page) },
    })),
  );
}
