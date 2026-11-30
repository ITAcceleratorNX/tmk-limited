import type { PageKey } from "@/lib/i18n";

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-FRMRS7EX1W";
export const YM_ID = Number(process.env.NEXT_PUBLIC_YM_ID || 113898105);

/** Staging copy (test.tmk-limited.com): no counters, no indexing, test mailbox. */
export const IS_STAGING = process.env.NEXT_PUBLIC_SITE_ENV === "staging";

/** Counters are never loaded on staging; events are only logged to the console there. */
export const ANALYTICS_ENABLED = !IS_STAGING && process.env.NEXT_PUBLIC_ANALYTICS !== "off";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    ym?: (id: number, method: string, ...args: unknown[]) => void;
  }
}

/** `project` parameter of lead_form: public slug of the company page or the page key. */
export function analyticsProject(page: PageKey): string {
  const slugs: Partial<Record<PageKey, string>> = {
    workflow: "workflow",
    valar: "valar-group",
    technohorizon: "tmk-technohorizon-llp",
    qaitadan: "qaitadan-creative-partners",
  };
  return slugs[page] ?? (page === "home" ? "home" : page);
}

/**
 * Sends an event to GA4 and Yandex Metrica. gtag/ym only exist after the visitor
 * accepted cookies, so nothing is sent before consent.
 */
export function track(name: string, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;

  if (!ANALYTICS_ENABLED) {
    console.info("[analytics]", name, params);
    return;
  }

  window.gtag?.("event", name === "lead_form" ? "generate_lead" : name, params);
  window.ym?.(YM_ID, "reachGoal", name, params);
}

let loaded = false;

/** Injects GA4 and Yandex Metrica. Called only after «Принять» in the cookie banner. */
export function loadAnalytics() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;

  if (!ANALYTICS_ENABLED) {
    console.info("[analytics] counters disabled on this environment");
    return;
  }

  // GA4
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  const ga = document.createElement("script");
  ga.async = true;
  ga.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(ga);

  // Yandex Metrica
  const ymQueue = function (...args: unknown[]) {
    (ymQueue as unknown as { a: unknown[] }).a.push(args);
  } as Window["ym"] & { a: unknown[]; l: number };
  ymQueue.a = [];
  ymQueue.l = Date.now();
  window.ym = ymQueue;
  const ym = document.createElement("script");
  ym.async = true;
  ym.src = `https://mc.yandex.ru/metrika/tag.js?id=${YM_ID}`;
  document.head.appendChild(ym);
  window.ym(YM_ID, "init", {
    webvisor: true,
    clickmap: true,
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true,
  });
}

export function analyticsLoaded() {
  return loaded;
}
