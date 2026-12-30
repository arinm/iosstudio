import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { LOCALES, type Locale } from "@/lib/i18n";
import { parse, type Block } from "@/lib/markdown";
import { PAGES, type PageDef } from "@/lib/pages";
import type { Home, Ui } from "@/lib/copy";

const ROOT = path.join(process.cwd(), "content");

export type Page = {
  id: string;
  def?: PageDef;
  /** Path on the site, with the language in front. */
  href: string;
  /** For the tab and search results. */
  title: string;
  description: string;
  h1: string;
  /** Short name for menus. */
  label: string;
  updated: string;
  lead: string;
  blocks: Block[];
  /** 1–12 on the month pages. */
  month?: number;
};

const read = (locale: Locale, file: string) => {
  const full = path.join(ROOT, locale.id, file);
  return fs.existsSync(full) ? fs.readFileSync(full, "utf8") : undefined;
};

function readJson<T>(locale: Locale, file: string): T {
  const text = read(locale, file);
  if (!text) throw new Error(`content/${locale.id}/${file} is missing`);
  return JSON.parse(text) as T;
}

export const getUi = cache((locale: Locale) => readJson<Ui>(locale, "ui.json"));
export const getHome = cache((locale: Locale) => readJson<Home>(locale, "home.json"));

/** Languages with a home page; the others are not on the site yet. */
export const liveLocales = cache(() => LOCALES.filter((l) => read(l, "home.json")));

export const homeHref = (locale: Locale) => locale.prefix || "/";

/** `{month}` and friends in a sentence from ui.json. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (whole, key) => {
    if (!(key in values)) throw new Error(`no value for ${whole} in "${text}"`);
    return String(values[key]);
  });
}

export const YEAR = 2027;

function monthPage(locale: Locale, month: number): Page {
  const { months } = getUi(locale);
  const first = new Date(Date.UTC(YEAR, month - 1, 1));
  const values = {
    month: months.names[month - 1],
    slug: months.slugs[month - 1],
    year: YEAR,
    days: new Date(Date.UTC(YEAR, month, 0)).getUTCDate(),
    weekday: new Intl.DateTimeFormat(locale.intl, { weekday: "long", timeZone: "UTC" }).format(first),
  };
  return {
    id: `month-${month}`,
    month,
    href: `${locale.prefix}/${fill(months.path, values)}`,
    title: fill(months.title, values),
    description: fill(months.description, values),
    h1: fill(months.h1, values),
    label: fill(months.label, values),
    updated: months.updated,
    lead: `${fill(months.lead, values)} ${months.notes[month - 1]}`,
    blocks: [],
  };
}

/** Every page of a language by id, the twelve month pages included. */
export const getPages = cache((locale: Locale): Map<string, Page> => {
  const pages = new Map<string, Page>();
  for (const def of PAGES) {
    const file = `pages/${def.id}.md`;
    const source = read(locale, file);
    if (!source) continue;
    const { meta, lead, blocks } = parse(source, `content/${locale.id}/${file}`);
    for (const key of ["title", "description", "label", "slug", "updated"]) {
      if (!meta[key]) throw new Error(`content/${locale.id}/${file}: no ${key}`);
    }
    pages.set(def.id, {
      id: def.id,
      def,
      href: `${locale.prefix}/${meta.slug}`,
      title: meta.title,
      description: meta.description,
      h1: meta.h1 ?? meta.title,
      label: meta.label,
      updated: meta.updated,
      lead,
      blocks,
    });
  }
  for (let m = 1; m <= 12; m++) pages.set(`month-${m}`, monthPage(locale, m));
  const seen = new Map<string, string>();
  for (const page of pages.values()) {
    if (seen.has(page.href)) throw new Error(`${page.href}: used by ${seen.get(page.href)} and ${page.id}`);
    seen.set(page.href, page.id);
  }
  return pages;
});

export function pageByPath(locale: Locale, segments: string[]): Page | undefined {
  const href = `/${segments.map(decodeURIComponent).join("/")}`;
  return [...getPages(locale).values()].find((p) => p.href === href);
}

/** Where a page lives in each language that has it: for hreflang, the
 *  language menu and the sitemap. `home` for the front page. */
export function alternates(id: string): { locale: Locale; href: string }[] {
  return liveLocales().flatMap((locale) => {
    const href = id === "home" ? homeHref(locale) : getPages(locale).get(id)?.href;
    return href ? [{ locale, href }] : [];
  });
}

export function hreflangMap(id: string, base = ""): Record<string, string> {
  return Object.fromEntries(
    alternates(id).flatMap(({ locale, href }) =>
      locale.hreflang.map((tag) => [tag, `${base}${href === "/" ? "/" : href}`]),
    ),
  );
}
