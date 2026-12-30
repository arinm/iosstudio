import Maker from "@/components/article/Maker";
import { YEAR, getUi } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import files from "@/lib/wallpapers-2027.json";

export default function MakerSection({ locale }: { locale: Locale }) {
  const { maker, months, sizes } = getUi(locale);
  return (
    <Maker
      labels={{ ...maker, outer: sizes.outer, inner: sizes.inner }}
      monthNames={months.names}
      days={files[locale.wallpapers].days}
      years={[YEAR - 1, YEAR, YEAR + 1]}
      firstYear={YEAR}
      firstDay={locale.weekStart}
      redSundays={locale.redSundays}
      date={new Intl.DateTimeFormat(locale.intl, { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(YEAR, 0, 12)))}
    />
  );
}
