import type { Metadata } from "next";
import { APP_STORE_ID, BASE_URL } from "@/lib/base";
import { alternates, hreflangMap } from "@/lib/content";
import { LOCALES, type Locale } from "@/lib/i18n";
import { ogImage } from "@/lib/og";

type Text = { id: string; href: string; title: string; description: string; imageAlt: string };

/** Head tags of a page and of the same page in the other languages. */
export function pageMetadata(locale: Locale, page: Text): Metadata {
  const url = `${BASE_URL}${page.href}`;
  const languages = hreflangMap(page.id, BASE_URL);
  const image = { ...ogImage(locale, page.id), alt: page.imageAlt };
  const others = new Set(alternates(page.id).map((a) => a.locale.id));
  return {
    metadataBase: new URL(BASE_URL),
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url, languages },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: "Lock Screen Studio",
      type: page.id === "home" ? "website" : "article",
      locale: locale.ogLocale,
      alternateLocale: LOCALES.filter((l) => l.id !== locale.id && others.has(l.id)).map((l) => l.ogLocale),
      images: [image],
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [image] },
    itunes: { appId: APP_STORE_ID },
  };
}
