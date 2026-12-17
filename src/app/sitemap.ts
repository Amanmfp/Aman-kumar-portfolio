import type { MetadataRoute } from "next";

import { siteConfig } from "@/constants";

/**
 * Single-page portfolio: only the root URL is indexable.
 * Section anchors (/#about, …) are intentionally omitted — crawlers ignore fragments.
 * Add entries here when real routes (e.g. /projects/[slug]) are introduced.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
