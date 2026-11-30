"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { analyticsLoaded, loadAnalytics, YM_ID } from "@/lib/analytics";
import { pagePath } from "@/lib/i18n";

const STORAGE_KEY = "tmk_cookie_consent";
export const OPEN_COOKIE_SETTINGS = "tmk:cookie-settings";

type Consent = "accepted" | "declined";

function readConsent(): Consent | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "accepted" || value === "declined" ? value : null;
  } catch {
    return null;
  }
}

function saveConsent(value: Consent) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Private mode: the choice lasts for this page view only.
  }
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
}

export function CookieConsent() {
  const { locale, t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const prevUrl = useRef<string | null>(null);

  useEffect(() => {
    const consent = readConsent();
    if (consent === "accepted") loadAnalytics();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- consent lives in localStorage, unknown during SSR
    else if (consent === null) setOpen(true);

    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
  }, []);

  // Metrica counts the first view itself; client-side navigations need an explicit hit.
  useEffect(() => {
    const url = window.location.href;
    if (prevUrl.current && prevUrl.current !== url) {
      window.ym?.(YM_ID, "hit", url, { referer: prevUrl.current });
    }
    prevUrl.current = url;
  }, [pathname]);

  const accept = () => {
    saveConsent("accepted");
    setOpen(false);
    loadAnalytics();
  };

  const decline = () => {
    saveConsent("declined");
    setOpen(false);
    // Counters that were already running cannot be unloaded — reload without them.
    if (analyticsLoaded()) window.location.reload();
  };

  if (!open) return null;

  const button =
    "inline-flex h-[44px] min-w-[132px] flex-1 items-center justify-center border px-5 text-sm font-medium transition-colors sm:flex-none";

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={t.cookie.label}
      className="fixed inset-x-0 bottom-0 z-[90] border-t border-gold bg-navy text-white shadow-[0_-8px_24px_rgba(0,0,0,0.18)]"
    >
      <div className="tilda-container flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-4">
        <p className="text-[13px] leading-[1.45] text-white/90 sm:text-sm">
          {t.cookie.textBefore}
          <Link href={pagePath("policy", locale)} className="text-gold underline hover:text-white">
            {t.cookie.linkText}
          </Link>
          {t.cookie.textAfter}
        </p>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={accept} className={`${button} border-white bg-white text-navy hover:bg-white/90`}>
            {t.cookie.accept}
          </button>
          <button type="button" onClick={decline} className={`${button} border-white bg-white text-navy hover:bg-white/90`}>
            {t.cookie.decline}
          </button>
        </div>
      </div>
    </div>
  );
}
