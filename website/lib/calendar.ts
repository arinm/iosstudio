/** 0 Sunday, 1 Monday. */
export type WeekStart = 0 | 1;

/** Weeks of a month as day numbers, 0 where the week belongs to another month. */
export function monthWeeks(year: number, month: number, weekStart: WeekStart): number[][] {
  const lead = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() - weekStart + 7) % 7;
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells = [...Array<number>(lead).fill(0), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(0);
  return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
}

/** Weekday names from the first day of the week. 3 January 2027 is a Sunday. */
export function weekdays(intl: string, weekStart: WeekStart, style: "short" | "long"): string[] {
  const format = new Intl.DateTimeFormat(intl, { weekday: style, timeZone: "UTC" });
  return Array.from({ length: 7 }, (_, i) => format.format(new Date(Date.UTC(2027, 0, 3 + weekStart + i))));
}
