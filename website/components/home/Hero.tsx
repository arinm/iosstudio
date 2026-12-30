import { AppleIcon } from "@/components/Icons";
import Shot from "@/components/Shot";
import { getHome, getPages, getUi } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { appStoreUrl } from "@/lib/links";

export default function Hero({ locale }: { locale: Locale }) {
  const { hero } = getHome(locale);
  const templates = getPages(locale).get("templates");
  return (
    <section className="relative overflow-hidden px-6 pt-28 pb-16 lg:pt-36">
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-14 lg:flex-row lg:gap-20">
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl xl:text-6xl">
            <span className="block">{hero.line1}</span> <span className="gradient-text block">{hero.line2}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/65 lg:mx-0">{hero.text}</p>
          <div className="mt-9 flex flex-col items-center gap-x-6 gap-y-4 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href={appStoreUrl(locale, "hero")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-indigo-600 px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-indigo-500"
            >
              <AppleIcon />
              {getUi(locale).download}
            </a>
            {templates && (
              <a href={templates.href} className="py-2 text-base text-white/75 underline decoration-white/25 underline-offset-4 hover:decoration-white/70">
                {hero.secondary}
              </a>
            )}
          </div>
          <p className="mt-5 text-balance text-sm text-white/45">{hero.note}</p>
        </div>

        <div className="relative w-[270px] shrink-0 sm:w-[300px]">
          <div className="pointer-events-none absolute -inset-16 rounded-full bg-indigo-500/20 blur-[110px]" />
          <Shot locale={locale} name="lock_calendar" alt={hero.alt} sizes="300px" eager className="relative rounded-[48px]" />
        </div>
      </div>
    </section>
  );
}
