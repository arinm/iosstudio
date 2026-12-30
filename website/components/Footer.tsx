import { Brand } from "@/components/Icons";
import { RegionList } from "@/components/Navbar";
import { getPages, getUi, homeHref } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { appStoreUrl } from "@/lib/links";

export default function Footer({ locale, pageId }: { locale: Locale; pageId: string }) {
  const ui = getUi(locale);
  const { footer, nav } = ui;
  const pages = getPages(locale);
  const home = homeHref(locale);
  const link = (id: string) => {
    const page = pages.get(id);
    return page ? [{ label: page.label, href: page.href }] : [];
  };
  const columns = [
    {
      title: footer.product,
      links: [
        { label: nav.howItWorks, href: `${home}#how-it-works` },
        ...link("templates"),
        { label: footer.faq, href: `${home}#faq` },
      ],
    },
    { title: footer.free, links: ["wallpapers-2027", "calendar-maker", "wallpaper-sizes"].flatMap(link) },
    {
      title: footer.guides,
      links: [...pages.values()].filter((p) => p.def?.guide).map((p) => ({ label: p.label, href: p.href })),
    },
    {
      title: footer.legal,
      links: [
        { label: footer.privacy, href: "/privacy" },
        { label: footer.terms, href: "/terms" },
      ],
    },
  ];
  const [before, after] = footer.rights.replace("{year}", String(new Date().getFullYear())).split("{company}");

  return (
    <footer className="border-t border-white/5 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Brand />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">{footer.tagline}</p>
            <a
              href={appStoreUrl(locale, "footer")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm text-indigo-300 underline decoration-indigo-300/40 underline-offset-4 hover:decoration-indigo-300"
            >
              {ui.download}
            </a>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-sm font-semibold text-white/80">{column.title}</h2>
              <ul className="mt-3 space-y-1">
                {column.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="inline-block py-1 text-sm text-white/50 transition-colors hover:text-white/80">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-white/5 pt-8">
          <h2 className="text-sm font-semibold text-white/80">{nav.region}</h2>
          <div className="region-row mt-3">
            <RegionList locale={locale} pageId={pageId} className="flex gap-2 py-1 text-sm text-white/60 hover:text-white aria-[current]:text-white" />
          </div>
          <p className="mt-10 text-xs text-white/40">
            {before}
            <a href="https://arinitsolutions.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white/80">
              Arinitsolutions
            </a>
            {after}
          </p>
        </div>
      </div>
    </footer>
  );
}
