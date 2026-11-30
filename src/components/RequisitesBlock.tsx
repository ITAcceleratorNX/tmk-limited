"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { siteConfig } from "@/lib/site";

/** Legal details of TMK LIMITED LLP (About, Contacts). */
export function RequisitesBlock({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  const r = t.requisites;

  return (
    <section className={className}>
      <p className="section-label">{r.label}</p>
      <h2 className="section-title mt-4 lg:mt-7">{r.heading}</h2>
      <dl className="mt-8 grid max-w-[860px] gap-x-10 gap-y-5 border-t border-[#d6d8db] pt-8 text-navy sm:grid-cols-[220px_1fr]">
        <dt className="sr-only">{r.heading}</dt>
        <dd className="text-lg font-medium sm:col-span-2">{r.legalName}</dd>
        <dt className="text-sm uppercase text-gold">{r.binLabel}</dt>
        <dd className="text-base">{siteConfig.legal.bin}</dd>
        <dt className="text-sm uppercase text-gold">{r.legalAddressLabel}</dt>
        <dd className="text-base">{r.legalAddress}</dd>
        <dt className="text-sm uppercase text-gold">{r.officeLabel}</dt>
        <dd className="text-base">{r.office}</dd>
      </dl>
    </section>
  );
}
