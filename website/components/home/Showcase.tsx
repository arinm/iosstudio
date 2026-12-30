import Shot from "@/components/Shot";
import { getHome, getUi, fill } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { TEMPLATES, type TemplateId } from "@/lib/templates";

/** Two slow rows of real Lock Screens. The second half of each row repeats the
 *  first so the loop has no seam; it is hidden from screen readers. */
export default function Showcase({ locale }: { locale: Locale }) {
  const { showcase } = getHome(locale);
  const { templates } = getUi(locale);
  const lock = (["todo", "morning", "countdown", "reminders", "streak", "calendar"] as const).map((k) => ({
    name: `lock_${k}`,
    alt: showcase[k],
  }));
  const template = (id: TemplateId) => ({
    name: `tpl_${id}`,
    alt: fill(templates.alt, { name: templates.items[id].name }),
  });
  const rows = [
    [...lock, template("weekly_overview"), template("student_planner")],
    TEMPLATES.filter((t) => !["weekly_overview", "student_planner"].includes(t.id))
      .slice(0, 8)
      .map((t) => template(t.id)),
  ];

  return (
    <section className="py-10">
      {rows.map((row, r) => (
        <div key={r} className="fade-edges mb-7 overflow-hidden">
          <div className={`flex w-max ${r ? "animate-scroll-right" : "animate-scroll-left"}`}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex gap-5 pr-5" aria-hidden={copy ? true : undefined}>
                {row.map((shot) => (
                  <Shot key={shot.name} locale={locale} name={shot.name} alt={copy ? "" : shot.alt} sizes="156px" className="!w-[156px] shrink-0 rounded-[26px]" />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
