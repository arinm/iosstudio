import Shot from "@/components/Shot";
import { fill, getUi } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { TEMPLATES, type TemplateId } from "@/lib/templates";

type Props = { locale: Locale; only?: TemplateId[]; free?: boolean; heading: "h3" | "h4" };

export default function TemplateGrid({ locale, only, free, heading: Heading }: Props) {
  const { templates } = getUi(locale);
  const shown = TEMPLATES.filter((t) => (only ? only.includes(t.id) : free === undefined || t.free === free));
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
      {shown.map((t) => {
        const { name, text } = templates.items[t.id];
        return (
          <div key={t.id}>
            <Shot
              locale={locale}
              name={`tpl_${t.id}`}
              alt={fill(templates.alt, { name })}
              sizes="(min-width: 1024px) 250px, 45vw"
              className="rounded-[1.8rem]"
            />
            <Heading className="!mt-4 !text-base font-semibold text-white">
              {name}{" "}
              <span className={`ml-1 inline-block text-xs font-semibold ${t.free ? "text-emerald-300" : "text-indigo-300"}`}>
                {t.free ? templates.free : templates.pro}
              </span>
            </Heading>
            <p className="!mt-1 text-sm leading-relaxed text-white/60">{text}</p>
          </div>
        );
      })}
    </div>
  );
}
