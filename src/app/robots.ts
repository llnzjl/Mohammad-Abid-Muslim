import type { MetadataRoute } from "next";

import { getPageUrl } from "@/lib/metadata";
import { siteData } from "@/data/portfolio";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: siteData.siteUrl ? getPageUrl("/sitemap.xml", false) : undefined,
  };
}
