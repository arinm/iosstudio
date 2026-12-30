/** One entry per country or region in the language menu. Adding a language is:
 *  an entry here, a `content/<id>/` folder, and the images named in it. */
export type LocaleId = "en" | "ja" | "ko" | "es" | "es-es" | "pt-br";

export type Locale = {
  id: LocaleId;
  /** First part of the URL; empty for English, which keeps its old addresses. */
  prefix: string;
  /** `<html lang>`. */
  htmlLang: string;
  /** What this version is offered for in search results. */
  hreflang: string[];
  ogLocale: string;
  /** Country and language as people there write them. */
  region: string;
  language: string;
  /** For dates, month names and weekday initials. */
  intl: string;
  /** App Store country; none lets Apple pick the visitor's own. */
  store?: string;
  /** 0 Sunday, 1 Monday: how calendars usually start there. */
  weekStart: 0 | 1;
  /** Sundays are printed in red on calendars there. */
  redSundays: boolean;
  /** Names of the wallpaper files drawn in this language. */
  wallpapers: "en" | "ja" | "ko" | "es" | "pt";
  /** Shown to a visitor whose browser prefers this language. */
  suggest: { text: string; action: string; dismiss: string };
};

export const LOCALES: Locale[] = [
  {
    id: "en",
    prefix: "",
    htmlLang: "en",
    hreflang: ["en", "x-default"],
    ogLocale: "en_US",
    region: "United States & international",
    language: "English",
    intl: "en-US",
    weekStart: 0,
    redSundays: false,
    wallpapers: "en",
    suggest: {
      text: "This page is also available in English.",
      action: "Read in English",
      dismiss: "Close",
    },
  },
  {
    id: "ja",
    prefix: "/ja",
    htmlLang: "ja",
    hreflang: ["ja"],
    ogLocale: "ja_JP",
    region: "日本",
    language: "日本語",
    intl: "ja-JP",
    store: "jp",
    weekStart: 0,
    redSundays: true,
    wallpapers: "ja",
    suggest: {
      text: "このページは日本語でも読めます。",
      action: "日本語で見る",
      dismiss: "閉じる",
    },
  },
  {
    id: "ko",
    prefix: "/ko",
    htmlLang: "ko",
    hreflang: ["ko"],
    ogLocale: "ko_KR",
    region: "대한민국",
    language: "한국어",
    intl: "ko-KR",
    store: "kr",
    weekStart: 0,
    redSundays: true,
    wallpapers: "ko",
    suggest: {
      text: "이 페이지를 한국어로도 볼 수 있어요.",
      action: "한국어로 보기",
      dismiss: "닫기",
    },
  },
  {
    // Latin America. Google reads no region code for it ("es-419" is ignored),
    // so this is plain "es", with Spain split off below.
    id: "es",
    prefix: "/es",
    htmlLang: "es-419",
    hreflang: ["es", "es-MX"],
    ogLocale: "es_LA",
    region: "México y Latinoamérica",
    language: "Español",
    intl: "es-MX",
    weekStart: 0,
    redSundays: false,
    wallpapers: "es",
    suggest: {
      text: "Esta página también está en español.",
      action: "Ver en español",
      dismiss: "Cerrar",
    },
  },
  {
    id: "es-es",
    prefix: "/es-es",
    htmlLang: "es-ES",
    hreflang: ["es-ES"],
    ogLocale: "es_ES",
    region: "España",
    language: "Español",
    intl: "es-ES",
    store: "es",
    weekStart: 1,
    redSundays: false,
    wallpapers: "es",
    suggest: {
      text: "Esta página también está en español.",
      action: "Ver en español",
      dismiss: "Cerrar",
    },
  },
  {
    id: "pt-br",
    prefix: "/pt-br",
    htmlLang: "pt-BR",
    hreflang: ["pt-BR", "pt"],
    ogLocale: "pt_BR",
    region: "Brasil",
    language: "Português",
    intl: "pt-BR",
    store: "br",
    weekStart: 0,
    redSundays: false,
    wallpapers: "pt",
    suggest: {
      text: "Esta página também está em português.",
      action: "Ver em português",
      dismiss: "Fechar",
    },
  },
];

export const DEFAULT_LOCALE = LOCALES[0];

export function localeById(id: LocaleId): Locale {
  return LOCALES.find((l) => l.id === id)!;
}

/** The locale a path belongs to: its first segment, or English. */
export function localeOfPath(path: string[] | undefined): Locale {
  const first = path?.[0];
  return LOCALES.find((l) => l.prefix === `/${first}`) ?? DEFAULT_LOCALE;
}

/** The locale that suits a browser language such as "es-AR" or "pt". */
export function localeForLanguage(tag: string): Locale | undefined {
  const lower = tag.toLowerCase();
  if (lower === "es-es") return localeById("es-es");
  const base = lower.split("-")[0];
  if (base === "es") return localeById("es");
  if (base === "pt") return localeById("pt-br");
  return LOCALES.find((l) => l.id === base);
}
