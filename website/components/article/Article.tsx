import Blocks from "@/components/article/Blocks";
import Callout from "@/components/article/Callout";
import MonthBody from "@/components/article/MonthBody";
import Rich from "@/components/article/Rich";
import { fill, getPages, getUi, homeHref, type Page } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { plain } from "@/lib/markdown";
import { articleData } from "@/lib/structured";
import JsonLd from "@/components/JsonLd";

export default function Article({ locale, page }: { locale: Locale; page: Page }) {
  const { article } = getUi(locale);
  const pages = getPages(locale);
  const parent = page.month ? pages.get("wallpapers-2027") : page.def?.guide ? pages.get("guides") : undefined;
  const crumbs = [
    { label: article.home, href: homeHref(locale) },
    ...(parent ? [{ label: page.month ? parent.label : article.guides, href: parent.href }] : []),
  ];
  const headings = page.blocks.flatMap((b) => (b.type === "h2" ? [b] : []));
  const isIndex = page.def?.kind === "guides";
  const updated = new Intl.DateTimeFormat(locale.intl, { dateStyle: "long", timeZone: "UTC" }).format(new Date(page.updated));

  return (
    <main className="px-6 pt-28 pb-20">
      <JsonLd data={articleData(locale, page, crumbs)} />
      <div className="mx-auto max-w-3xl">
        <nav aria-label={article.breadcrumb} className="text-sm text-white/45">
          {crumbs.map((c) => (
            <span key={c.href}>
              <a href={c.href} className="py-1 transition-colors hover:text-white/80">
                {c.label}
              </a>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
            </span>
          ))}
          <span className="text-white/65">{page.label}</span>
        </nav>
        <h1 className="mt-6 text-3xl leading-tight font-bold tracking-tight sm:text-4xl md:text-5xl">{page.h1}</h1>
        <p className="article-lead mt-5 text-lg leading-relaxed text-white/70">
          <Rich locale={locale} text={page.lead} />
        </p>
        {!isIndex && (
          <p className="mt-4 text-sm text-white/45">
            <time dateTime={page.updated}>{fill(article.updated, { date: updated })}</time>
          </p>
        )}
        {headings.length > 3 && !isIndex && (
          <nav aria-label={article.onThisPage} className="mt-8 border-l border-white/15 pl-5 text-sm">
            <p className="font-semibold text-white/80">{article.onThisPage}</p>
            <ul className="mt-1.5">
              {headings.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="inline-block py-1 text-white/60 hover:text-white">
                    {plain(h.text)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      <div className="article mt-10">
        {isIndex && <PageList pages={[...pages.values()].filter((p) => p.def?.guide)} />}
        {page.month && <MonthBody locale={locale} page={page} />}
        <Blocks locale={locale} blocks={page.blocks} />
      </div>

      <div className="mx-auto max-w-3xl">
        <Callout locale={locale} source={page.def?.source ?? "wallpapers_2027"} />
        <section className="mt-20">
          <h2 className="text-xl font-bold text-white">{article.more}</h2>
          <div className="mt-3">
            <PageList pages={related(pages, page)} compact />
          </div>
        </section>
      </div>
    </main>
  );
}

function PageList({ pages, compact = false }: { pages: Page[]; compact?: boolean }) {
  return (
    <div className={compact ? "grid gap-x-10 sm:grid-cols-2" : ""}>
      {pages.map((p) => (
        <a key={p.id} href={p.href} className="group block border-t border-white/10 py-5 !no-underline">
          <span className={`font-semibold text-white group-hover:text-indigo-200 ${compact ? "" : "text-lg"}`}>{compact ? p.label : p.h1}</span>
          <span className="mt-1.5 block text-sm leading-relaxed text-white/55">{p.description}</span>
        </a>
      ))}
    </div>
  );
}

/** What to read next, by page; the rest of the list fills up to four. */
const NEXT: Record<string, string[]> = {
  "wallpapers-2027": ["calendar-maker", "calendar", "wallpaper-sizes", "automation"],
  "calendar-maker": ["wallpapers-2027", "wallpaper-sizes", "calendar", "templates"],
  templates: ["automation", "calendar", "todo", "widget-vs-wallpaper"],
  "wallpaper-sizes": ["calendar-maker", "wallpapers-2027", "automation", "templates"],
  guides: ["wallpapers-2027", "calendar-maker", "templates", "wallpaper-sizes"],
  calendar: ["google-outlook", "automation", "wallpapers-2027", "widget-vs-wallpaper"],
  todo: ["reminders", "automation", "notes", "calendar"],
  automation: ["troubleshooting", "templates", "calendar", "todo"],
  "google-outlook": ["calendar", "automation", "class-schedule", "widget-vs-wallpaper"],
  reminders: ["todo", "automation", "notes", "countdown"],
  countdown: ["class-schedule", "automation", "year-in-pixels", "templates"],
  notes: ["todo", "reminders", "templates", "countdown"],
  "class-schedule": ["google-outlook", "countdown", "calendar", "automation"],
  "widget-vs-wallpaper": ["calendar", "todo", "automation", "templates"],
  troubleshooting: ["automation", "wallpaper-sizes", "templates", "calendar"],
  "year-in-pixels": ["todo", "countdown", "automation", "wallpapers-2027"],
};

function related(pages: Map<string, Page>, page: Page): Page[] {
  const ids = NEXT[page.id] ?? ["calendar-maker", "calendar", "automation", "wallpaper-sizes"];
  return ids.flatMap((id) => pages.get(id) ?? []);
}
