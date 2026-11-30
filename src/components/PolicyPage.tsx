"use client";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { useLanguage } from "@/components/LanguageProvider";
import { getPrivacy } from "@/lib/i18n/privacy";

export function PolicyPage() {
  const { locale } = useLanguage();
  const content = getPrivacy(locale);

  return (
    <main className="mx-auto max-w-3xl px-6 pb-16 pt-[150px] md:px-10 md:pb-24 md:pt-[170px]">
      <Breadcrumbs className="mb-8" />
      <div className="gold-line mb-8" />
      <h1 className="text-4xl font-semibold text-text-heading md:text-5xl">{content.title}</h1>
      <p className="mt-4 text-sm text-text-muted">{content.updated}</p>

      <div className="mt-12 space-y-10">
        {content.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-lg font-semibold text-text-heading">{section.title}</h2>
            <div className="mt-4 space-y-3">
              {section.paragraphs.map((p) => (
                <p key={p} className="text-sm leading-relaxed text-text-muted">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
