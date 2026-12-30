import type { WeekStart } from "@/lib/calendar";

/** Names of the wallpaper files, for both the server and the browser. They are
 *  drawn by scripts/wallpapers.py from lib/wallpapers-2027.json:
 *  `<name>[-black|-light][-monday]`, with a small WebP of each in thumbs/. */
export const STYLES = ["color", "black", "light"] as const;
export type Style = (typeof STYLES)[number];

const DIR = "/wallpapers/2027";

/** The clean background of a month, for the maker; 0 is the whole year. */
export const backgroundFile = (month: number) => `${DIR}/backgrounds/${String(month).padStart(2, "0")}.jpg`;

export function wallpaperFiles(base: { folder: string; file: string }, style: Style, start: WeekStart) {
  const name = `${base.file}${style === "color" ? "" : `-${style}`}${start ? "-monday" : ""}`;
  return {
    src: `${DIR}/${base.folder}${name}.${style === "color" ? "jpg" : "png"}`,
    thumb: `${DIR}/thumbs/${base.folder}${name}.webp`,
  };
}
