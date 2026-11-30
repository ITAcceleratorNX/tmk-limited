"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { pagePath } from "@/lib/i18n";
import type { RichText } from "@/lib/i18n/types";

export function RichTextView({ text, linkClassName }: { text: RichText; linkClassName?: string }) {
  const { locale } = useLanguage();
  return (
    <>
      {text.map((part, index) =>
        typeof part === "string" ? (
          <span key={index}>{part}</span>
        ) : (
          <Link key={index} href={pagePath(part.page, locale)} className={linkClassName}>
            {part.text}
          </Link>
        ),
      )}
    </>
  );
}
