import type { MetadataRoute } from "next";
import { IS_STAGING } from "@/lib/analytics";
import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // The staging copy must never be indexed (TZ section 1).
  if (IS_STAGING) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
