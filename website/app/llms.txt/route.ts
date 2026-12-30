import { BASE_URL } from "@/lib/base";
import { getHome, getPages, homeHref, liveLocales } from "@/lib/content";
import { DEFAULT_LOCALE } from "@/lib/i18n";

export const dynamic = "force-static";

/** A plain index of the site for AI assistants (llmstxt.org). */
export function GET() {
  const home = getHome(DEFAULT_LOCALE);
  const pages = [...getPages(DEFAULT_LOCALE).values()];
  const list = (of: typeof pages) => of.map((p) => `- [${p.h1}](${BASE_URL}${p.href}): ${p.description}`).join("\n");
  const languages = liveLocales().map((l) => `- [${l.language} (${l.region})](${BASE_URL}${homeHref(l)})`);
  const text = `# Lock Screen Studio

> ${home.description}

${home.hero.text}

## Questions and answers

${home.faq.items.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Free tools and wallpapers

${list(pages.filter((p) => !p.def?.guide && !p.month && p.id !== "guides"))}

## Guides

${list(pages.filter((p) => p.def?.guide))}

## Languages

${languages.join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
