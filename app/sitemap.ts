// Lists the public URLs search engines should crawl.
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return [
    {
      url: new URL("/", baseUrl).toString(),
      lastModified: new Date("2026-12-04"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
