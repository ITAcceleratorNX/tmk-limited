"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { pagePath } from "@/lib/i18n";
import { crumbsFor } from "@/lib/seo";

/** Visible breadcrumbs; the BreadcrumbList JSON-LD of the page is built from the same data. */
export function Breadcrumbs({ variant = "light", className = "" }: { variant?: "hero" | "light"; className?: string }) {
  const { locale, page } = useLanguage();
  const crumbs = crumbsFor(locale, page);

  return (
    <nav aria-label="breadcrumbs" className={`text-sm ${variant === "hero" ? "text-white/70" : "text-text-muted"} ${className}`}>
      {crumbs.map((crumb, index) => {
        const last = index === crumbs.length - 1;
        return (
          <span key={crumb.page}>
            {index > 0 && <span className="mx-5">/</span>}
            {last ? (
              <span className="text-gold" aria-current="page">
                {crumb.name}
              </span>
            ) : (
              <Link href={pagePath(crumb.page, locale)} className="hover:text-gold">
                {crumb.name}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
