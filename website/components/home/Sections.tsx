import { AppleIcon, CheckIcon } from "@/components/Icons";
import Shot from "@/components/Shot";
import TemplateGrid from "@/components/TemplateGrid";
import { getHome, getPages } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { appStoreUrl } from "@/lib/links";

type Props = { locale: Locale };

const H2 = "text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl";
const TEXT = "text-lg leading-relaxed text-white/60";
const LINK =
  "inline-block py-2 text-base text-indigo-300 underline decoration-indigo-300/40 underline-offset-4 hover:decoration-indigo-300";

export function Auto({ locale }: Props) {
  const { auto, showcase } = getHome(locale);
  const guide = getPages(locale).get("automation");
  return (
    <section id="features" className="px-6 py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-14 md:grid-cols-2">
        <div className="reveal order-2 mx-auto w-[260px] md:order-1">
          <Shot locale={locale} name="lock_morning" alt={showcase.morning} sizes="260px" className="rounded-[42px]" />
        </div>
        <div className="reveal order-1 md:order-2">
          <h2 className={H2}>
            <span className="block">{auto.line1}</span> <span className="block">{auto.line2}</span>
          </h2>
          <p className={`mt-6 ${TEXT}`}>{auto.text}</p>
          {guide && (
            <a href={guide.href} className={`mt-5 ${LINK}`}>
              {auto.link}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function Widget({ locale }: Props) {
  const { widget } = getHome(locale);
  return (
    <section id="widget" className="overflow-hidden px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-indigo-300">{widget.eyebrow}</p>
          <h2 className={`mt-3 ${H2}`}>
            <span className="block">{widget.line1}</span> <span className="gradient-text block">{widget.line2}</span>
          </h2>
          <p className={`mt-6 ${TEXT}`}>{widget.text}</p>
        </div>

        <div className="mt-16 grid items-center gap-12 md:grid-cols-2">
          <div className="relative flex justify-center">
            <div className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-indigo-500/15 blur-[110px]" />
            <div className="relative h-[250px] w-[250px] rounded-[40px] bg-white p-6 text-gray-900" aria-hidden="true">
              <p className="text-sm font-bold text-gray-500">{widget.today}</p>
              <ul className="mt-3 space-y-3.5">
                {widget.todos.map((todo, i) => (
                  <li key={todo} className="flex items-center gap-2.5">
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${i ? "border-2 border-gray-300" : "bg-indigo-600"}`}>
                      {!i && (
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      )}
                    </span>
                    <span className={`text-[15px] leading-tight ${i ? "" : "text-gray-400 line-through"}`}>{todo}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ul className="space-y-7">
            {widget.items.map((item) => (
              <li key={item.title} className="reveal">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-1 leading-relaxed text-white/60">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Customize({ locale }: Props) {
  const { customize, showcase } = getHome(locale);
  return (
    <section className="overflow-hidden px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        <div className="reveal">
          <p className="text-sm font-semibold text-indigo-300">{customize.eyebrow}</p>
          <h2 className={`mt-3 ${H2}`}>{customize.title}</h2>
          <p className={`mt-6 ${TEXT}`}>{customize.text}</p>
          <ul className="mt-8 space-y-4">
            {customize.items.map((item) => (
              <li key={item} className="flex gap-3 text-white/85">
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto flex w-full max-w-[420px] items-center justify-center">
          <Shot locale={locale} name="lock_streak" alt="" sizes="190px" className="absolute left-0 !w-[44%] -rotate-6 rounded-[30px] opacity-70" />
          <Shot locale={locale} name="lock_countdown" alt="" sizes="190px" className="absolute right-0 !w-[44%] rotate-6 rounded-[30px] opacity-70" />
          <Shot locale={locale} name="app_theme" alt={showcase.theme} sizes="230px" className="relative z-10 !w-[54%] rounded-[36px]" />
        </div>
      </div>
    </section>
  );
}

export function Templates({ locale }: Props) {
  const { templates } = getHome(locale);
  const page = getPages(locale).get("templates");
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className={H2}>{templates.title}</h2>
          <p className={`mt-5 ${TEXT}`}>{templates.text}</p>
        </div>
        <div className="mt-14">
          <TemplateGrid locale={locale} only={["today_dashboard", "just_todo", "student_planner", "meeting_day"]} heading="h3" />
        </div>
        {page && (
          <p className="mt-10 text-center">
            <a href={page.href} className={LINK}>
              {templates.link}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}

export function HowItWorks({ locale }: Props) {
  const { how } = getHome(locale);
  const shots = ["tpl_minimal_agenda", "app_theme", "lock_morning"];
  return (
    <section id="how-it-works" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className={H2}>{how.title}</h2>
          <p className={`mt-5 ${TEXT}`}>{how.text}</p>
        </div>
        <ol className="mt-14 grid gap-10 md:grid-cols-3">
          {how.steps.map((step, i) => (
            <li key={step.title} className="reveal text-center">
              <div className="mx-auto h-[300px] w-[200px] overflow-hidden [mask-image:linear-gradient(#000_75%,transparent)]">
                <Shot locale={locale} name={shots[i]} alt="" sizes="200px" className="rounded-[32px]" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">
                <span className="mr-2 text-indigo-300">{i + 1}</span>
                {step.title}
              </h3>
              <p className="mx-auto mt-2 max-w-xs leading-relaxed text-white/60">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FreeStuff({ locale }: Props) {
  const { free } = getHome(locale);
  const pages = getPages(locale);
  const items = ["wallpapers-2027", "calendar-maker", "calendar", "todo", "automation", "wallpaper-sizes"].flatMap((id) => pages.get(id) ?? []);
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className={`${H2} text-center`}>{free.title}</h2>
        <p className={`mt-5 text-center ${TEXT}`}>{free.text}</p>
        <ul className="mt-12 grid gap-x-10 sm:grid-cols-2">
          {items.map((page) => (
            <li key={page.id} className="border-t border-white/10">
              <a href={page.href} className="group block py-5">
                <span className="font-semibold text-white group-hover:text-indigo-200">{page.label}</span>
                <span className="mt-1.5 block text-sm leading-relaxed text-white/55">{page.description}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq({ locale }: Props) {
  const { faq } = getHome(locale);
  return (
    <section id="faq" className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className={`${H2} text-center`}>{faq.title}</h2>
        <div className="mt-12 border-b border-white/10">
          {faq.items.map((item) => (
            <details key={item.q} className="faq border-t border-white/10">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-semibold text-white/90">
                {item.q}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0 text-white/45" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="pr-10 pb-6 leading-relaxed text-white/60">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Cta({ locale }: Props) {
  const { cta } = getHome(locale);
  return (
    <section id="download" className="relative overflow-hidden px-6 py-28">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[400px] w-[600px] rounded-full bg-indigo-500/10 blur-[120px]" />
      </div>
      <div className="relative mx-auto max-w-2xl text-center">
        <h2 className={H2}>
          <span className="block">{cta.line1}</span> <span className="gradient-text block">{cta.line2}</span>
        </h2>
        <p className={`mt-6 ${TEXT}`}>{cta.text}</p>
        <a
          href={appStoreUrl(locale, "cta_main")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-indigo-600 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-indigo-500"
        >
          <AppleIcon />
          {cta.button}
        </a>
        <p className="mt-4 text-balance text-sm text-white/45">{cta.note}</p>
      </div>
    </section>
  );
}
