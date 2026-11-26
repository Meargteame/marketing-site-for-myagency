import type { MetadataRoute } from "next";
import { config } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${config.siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${config.siteUrl}/privacy/`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
