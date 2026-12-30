import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/base";
import { getPages, homeHref, hreflangMap, liveLocales } from "@/lib/content";
import { monthWallpapers } from "@/lib/wallpapers";

// lastModified is the date written in the page, never "now": a date that
// changes on every build tells search engines nothing.
export default function sitemap(): MetadataRoute.Sitemap {
  const legal = ["/privacy", "/terms"].map((path) => ({ url: `${BASE_URL}${path}`, priority: 0.2 }));
  return [
    ...liveLocales().flatMap((locale) => [
      { url: `${BASE_URL}${homeHref(locale)}`, priority: 1, alternates: { languages: hreflangMap("home", BASE_URL) } },
      ...[...getPages(locale).values()].map((page) => ({
        url: `${BASE_URL}${page.href}`,
        lastModified: page.updated,
        priority: page.def?.priority ?? 0.7,
        alternates: { languages: hreflangMap(page.id, BASE_URL) },
        ...(page.month && { images: monthWallpapers(locale, page.month).map((w) => `${BASE_URL}${w.src}`) }),
      })),
    ]),
    ...legal,
  ];
}
