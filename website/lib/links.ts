import type { Locale } from "@/lib/i18n";

const APP_ID = "id6761021115";

/** The App Store page, in the country's own store where the site knows it.
 *  `utm_medium` says which button was used. */
export function appStoreUrl(locale: Locale, source: string): string {
  const store = locale.store ? `/${locale.store}` : "";
  const campaign = locale.prefix ? `&utm_campaign=${locale.id}` : "";
  return `https://apps.apple.com${store}/app/lock-screen-studio/${APP_ID}?utm_source=website&utm_medium=${source}${campaign}`;
}
