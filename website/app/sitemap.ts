import type { MetadataRoute } from "next";
import { BASE_URL, GUIDES, GUIDES_INDEX, WALLPAPERS_2027 } from "@/lib/site";

// Real dates, not "now": a lastModified that changes on every build tells
// search engines nothing.
const GUIDES_UPDATED = new Date("2026-12-21");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: 1 },
    {
      url: `${BASE_URL}${WALLPAPERS_2027.href}`,
      lastModified: GUIDES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}${GUIDES_INDEX.href}`,
      lastModified: GUIDES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...GUIDES.map((g) => ({
      url: `${BASE_URL}${g.href}`,
      lastModified: GUIDES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${BASE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
