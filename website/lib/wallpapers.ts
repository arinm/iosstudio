import type { WeekStart } from "@/lib/calendar";
import { YEAR, fill, getUi } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { STYLES, wallpaperFiles, type Style } from "@/lib/wallpaper-files";
import files from "@/lib/wallpapers-2027.json";

export type Wallpaper = { name: string; alt: string; src: string; thumb: string; style: Style; start: WeekStart };

/** Folder and file name before the style and week start; month 0 is the whole
 *  year. */
export function wallpaperBase(locale: Locale, month: number): { folder: string; file: string } {
  const set = files[locale.wallpapers];
  return { folder: set.folder, file: month ? set.months[month - 1] : set.year };
}

function wallpaper(locale: Locale, month: number, style: Style, start: WeekStart): Wallpaper {
  const ui = getUi(locale);
  const name = month
    ? fill(ui.months.label, { month: ui.months.names[month - 1], year: YEAR })
    : ui.wallpapers.fullYear;
  return {
    name,
    alt: fill(ui.wallpapers.alt, { name }),
    style,
    start,
    ...wallpaperFiles(wallpaperBase(locale, month), style, start),
  };
}

export const yearWallpaper = (locale: Locale) => wallpaper(locale, 0, "color", locale.weekStart);

/** The six versions of a month, the usual one for the country first. */
export function monthWallpapers(locale: Locale, month: number): Wallpaper[] {
  const starts: WeekStart[] = locale.weekStart ? [1, 0] : [0, 1];
  return starts.flatMap((start) => STYLES.map((style) => wallpaper(locale, month, style, start)));
}
