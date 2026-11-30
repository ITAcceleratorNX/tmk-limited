import type { NextConfig } from "next";

const isStaging = process.env.NEXT_PUBLIC_SITE_ENV === "staging";

/** Pages that keep living under the new scheme (/page, /kz/page, /en/page). */
const PAGES = "about|projects|contacts|policy|workflow|valar-group|tmk-technohorizon-llp|qaitadan-creative-partners";

/** Completed projects whose pages were removed (TZ 4.11) — keep these redirects for at least a year. */
const REMOVED = "streamline-logistics|kazagris-ventures|tm-3ki-drilling-llp|qazconnect-telecom|table61";
const REMOVED_INTERNAL = "streamline|kazagris|tm3ki|qazconnect|horeca";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // 75 = default for the site; 90 = Workflow office photos (sources are small, avoid a third lossy pass).
    qualities: [75, 90],
  },
  experimental: {
    globalNotFound: true,
  },
  async headers() {
    if (!isStaging) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.tmk-limited.com" }],
        destination: "https://tmk-limited.com/:path*",
        permanent: true,
      },

      // Old locale-suffix scheme → new prefix scheme (TZ 5.2), one hop each.
      { source: "/ru", destination: "/", permanent: true },
      { source: "/kk", destination: "/kz", permanent: true },
      { source: `/:page(${PAGES})/ru`, destination: "/:page", permanent: true },
      { source: `/:page(${PAGES})/kz`, destination: "/kz/:page", permanent: true },
      { source: `/:page(${PAGES})/kk`, destination: "/kz/:page", permanent: true },
      { source: `/:page(${PAGES})/en`, destination: "/en/:page", permanent: true },

      // Former internal project URLs.
      { source: "/projects/workflow", destination: "/workflow", permanent: true },
      { source: "/projects/valar", destination: "/valar-group", permanent: true },
      { source: "/projects/technohorizon", destination: "/tmk-technohorizon-llp", permanent: true },
      { source: "/projects/qaitadan", destination: "/qaitadan-creative-partners", permanent: true },

      // Removed completed-project pages → home page of the same language.
      { source: `/:page(${REMOVED})`, destination: "/", permanent: true },
      { source: `/:page(${REMOVED})/ru`, destination: "/", permanent: true },
      { source: `/:page(${REMOVED})/kz`, destination: "/kz", permanent: true },
      { source: `/:page(${REMOVED})/kk`, destination: "/kz", permanent: true },
      { source: `/:page(${REMOVED})/en`, destination: "/en", permanent: true },
      { source: `/projects/:page(${REMOVED_INTERNAL})`, destination: "/", permanent: true },
    ];
  },
};

export default async function config() {
  if (process.env.ANALYZE !== "true") return nextConfig;
  const { default: bundleAnalyzer } = await import("@next/bundle-analyzer");
  return bundleAnalyzer({ enabled: true })(nextConfig);
}
