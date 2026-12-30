import Rich from "@/components/article/Rich";
import { MonthLinks } from "@/components/article/Wallpapers";
import { monthWeeks, weekdays } from "@/lib/calendar";
import { YEAR, getPages, getUi, type Page } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { monthWallpapers } from "@/lib/wallpapers";

export default function MonthBody({ locale, page }: { locale: Locale; page: Page }) {
  const { months, wallpapers } = getUi(locale);
  const month = page.month!;
  const short = weekdays(locale.intl, locale.weekStart, "short");
  const long = weekdays(locale.intl, locale.weekStart, "long");
  const sunday = locale.weekStart ? 6 : 0;

  return (
    <>
      <div className="wide grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3">
        {monthWallpapers(locale, month).map((w, i) => {
          const label = `${wallpapers[w.style]}, ${w.start ? wallpapers.monday : wallpapers.sunday}`;
          return (
            <a key={w.src} href={w.src} target="_blank" rel="noopener" className="block !no-underline">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={w.thumb}
                alt={`${w.alt} (${label})`}
                width={480}
                height={1043}
                loading={i < 3 ? "eager" : "lazy"}
                decoding="async"
                className="mx-auto h-auto w-full max-w-[300px] rounded-[1.8rem] border border-white/10"
              />
              <span className="mt-3 block text-center text-sm font-semibold text-white/85">{label}</span>
            </a>
          );
        })}
      </div>
      <div className="note">
        <p>
          <Rich locale={locale} text={months.saveNote} />
        </p>
      </div>

      <h2>{months.grid}</h2>
      <table className={`month-grid ${locale.redSundays ? "red-sundays" : ""}`}>
        <thead>
          <tr>
            {short.map((day, i) => (
              <th key={day} scope="col" abbr={long[i]} className={i === sunday ? "sunday" : undefined}>
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {monthWeeks(YEAR, month, locale.weekStart).map((week) => (
            <tr key={week.join()}>
              {week.map((day, i) => (
                <td key={i} className={i === sunday ? "sunday" : undefined}>
                  {day || ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <h2>{months.ownTitle}</h2>
      <p>
        <Rich locale={locale} text={months.ownText} />
      </p>

      <h2>{months.others}</h2>
      <MonthLinks locale={locale} except={month} />
      <p>
        <a href={getPages(locale).get("wallpapers-2027")!.href}>{months.all}</a>
      </p>
    </>
  );
}
