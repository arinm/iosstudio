import WallpaperGrid from "@/components/article/WallpaperGrid";
import { YEAR, fill, getPages, getUi } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { wallpaperBase } from "@/lib/wallpapers";

export function WallpaperGallery({ locale }: { locale: Locale }) {
  const { months, wallpapers } = getUi(locale);
  const pages = getPages(locale);
  const items = Array.from({ length: 13 }, (_, month) => {
    const name = month ? fill(months.label, { month: months.names[month - 1], year: YEAR }) : wallpapers.fullYear;
    return {
      name,
      alt: fill(wallpapers.alt, { name }),
      base: wallpaperBase(locale, month),
      page: month ? { href: pages.get(`month-${month}`)!.href, label: fill(wallpapers.monthPage, { month: months.names[month - 1] }) } : undefined,
    };
  });
  return <WallpaperGrid items={items} labels={wallpapers} firstDay={locale.weekStart} />;
}

export function MonthLinks({ locale, except }: { locale: Locale; except?: number }) {
  const pages = getPages(locale);
  return (
    <ul className="month-links">
      {Array.from({ length: 12 }, (_, i) => i + 1)
        .filter((month) => month !== except)
        .map((month) => {
          const page = pages.get(`month-${month}`)!;
          return (
            <li key={month}>
              <a href={page.href}>{page.label}</a>
            </li>
          );
        })}
    </ul>
  );
}
