import { BASE_URL } from "@/lib/base";
import type { Locale } from "@/lib/i18n";

/** Share cards, 1200×630, made by scripts/og.py into public/og/<locale>/. The
 *  month pages share the card of the 2027 page. */
export function ogImage(locale: Locale, id: string) {
  const name = id.startsWith("month-") ? "wallpapers-2027" : id;
  return { url: `${BASE_URL}/og/${locale.id}/${name}.jpg`, width: 1200, height: 630 };
}
