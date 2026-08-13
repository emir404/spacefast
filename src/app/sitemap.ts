import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/**
 * Add an entry here for each new public route. Nothing generates this
 * automatically, so a page without an entry will not be listed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
