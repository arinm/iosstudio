import { getPages, homeHref } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { appStoreUrl } from "@/lib/links";

/** `**bold**` and `[text](page-id)`. Links name pages, not addresses, so they
 *  point to the right language and a missing page stops the build. */
export default function Rich({ locale, text }: { locale: Locale; text: string }) {
  return text.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) return <TextLink key={i} locale={locale} id={link[2]} text={link[1]} />;
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

function TextLink({ locale, id, text }: { locale: Locale; id: string; text: string }) {
  if (id === "app-store") {
    return (
      <a href={appStoreUrl(locale, "text")} target="_blank" rel="noopener noreferrer">
        {text}
      </a>
    );
  }
  const href = id === "home" ? homeHref(locale) : getPages(locale).get(id)?.href;
  if (!href) throw new Error(`${locale.id}: link to unknown page "${id}"`);
  return <a href={href}>{text}</a>;
}
