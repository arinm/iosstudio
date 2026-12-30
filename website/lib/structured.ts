import { BASE_URL } from "@/lib/base";
import { getHome, homeHref, type Page } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { appStoreUrl } from "@/lib/links";
import { plain } from "@/lib/markdown";
import { ogImage } from "@/lib/og";
import { monthWallpapers, yearWallpaper, type Wallpaper } from "@/lib/wallpapers";

const CONTEXT = "https://schema.org";
const url = (href: string) => `${BASE_URL}${href}`;
const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  name: "Lock Screen Studio",
  url: `${BASE_URL}/`,
  logo: `${BASE_URL}/app-icon.png`,
};

const faq = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
  })),
});

export function homeData(locale: Locale) {
  const home = getHome(locale);
  return {
    "@context": CONTEXT,
    "@graph": [
      ORGANIZATION,
      {
        "@type": "WebSite",
        "@id": `${url(homeHref(locale))}#website`,
        name: "Lock Screen Studio",
        url: url(homeHref(locale)),
        inLanguage: locale.htmlLang,
        publisher: { "@id": ORGANIZATION["@id"] },
      },
      {
        "@type": "MobileApplication",
        name: "Lock Screen Studio",
        description: home.description,
        url: url(homeHref(locale)),
        installUrl: appStoreUrl(locale, "structured_data"),
        image: `${BASE_URL}/app-icon.png`,
        operatingSystem: "iOS 17.0",
        applicationCategory: "ProductivityApplication",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@id": ORGANIZATION["@id"] },
      },
      faq(home.faq.items),
    ],
  };
}

const image = (w: Wallpaper) => ({
  "@type": "ImageObject",
  name: w.alt,
  contentUrl: url(w.src),
  thumbnailUrl: url(w.thumb),
  width: 1320,
  height: 2868,
});

export function articleData(locale: Locale, page: Page, crumbs: { label: string; href: string }[]) {
  const questions = page.blocks.flatMap((b) => (b.type === "faq" ? b.items : []));
  const images =
    page.id === "wallpapers-2027"
      ? [yearWallpaper(locale), ...Array.from({ length: 12 }, (_, i) => monthWallpapers(locale, i + 1)[0])]
      : page.month
        ? monthWallpapers(locale, page.month)
        : [];
  return {
    "@context": CONTEXT,
    "@graph": [
      {
        "@type": page.def?.kind === "guides" ? "CollectionPage" : "Article",
        headline: page.h1,
        name: page.title,
        description: page.description,
        dateModified: page.updated,
        inLanguage: locale.htmlLang,
        mainEntityOfPage: url(page.href),
        image: ogImage(locale, page.id).url,
        author: ORGANIZATION,
        publisher: { "@id": ORGANIZATION["@id"] },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [...crumbs, { label: page.label, href: page.href }].map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.label,
          item: url(c.href),
        })),
      },
      ...(images.length
        ? [
            {
              "@type": "ItemList",
              name: page.h1,
              itemListElement: images.map((w, i) => ({ "@type": "ListItem", position: i + 1, item: image(w) })),
            },
          ]
        : []),
      ...(questions.length ? [faq(questions)] : []),
    ],
  };
}
