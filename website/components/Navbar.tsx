import { AppleIcon, Brand, GlobeIcon } from "@/components/Icons";
import { alternates, getPages, getUi, homeHref } from "@/lib/content";
import { localeById, type Locale } from "@/lib/i18n";
import { appStoreUrl } from "@/lib/links";

/** The two menus are native popovers: they open, close on a tap outside or
 *  Escape, and need no script. Changing country is a full page load, because
 *  the language of the whole document changes with it. */
export default function Navbar({ locale, pageId }: { locale: Locale; pageId: string }) {
  const { nav } = getUi(locale);
  const pages = getPages(locale);
  const home = homeHref(locale);
  const links = [
    { href: pages.get("templates")?.href, label: nav.templates },
    { href: `${home}#how-it-works`, label: nav.howItWorks },
    { href: pages.get("wallpapers-2027")?.href, label: nav.wallpapers },
    { href: pages.get("guides")?.href, label: nav.guides },
  ].filter((l) => l.href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-black/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <a href={home} aria-label="Lock Screen Studio">
          <Brand />
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm whitespace-nowrap text-white/65 transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-3">
          <button
            type="button"
            popoverTarget="region-menu"
            aria-label={`${nav.region}: ${locale.region}, ${locale.language}`}
            className="flex h-11 items-center gap-2 rounded-full px-3 text-sm text-white/65 transition-colors hover:text-white"
          >
            <GlobeIcon />
            <span className="hidden sm:inline">{locale.language}</span>
          </button>
          <a
            href={appStoreUrl(locale, "navbar")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-white/5 lg:flex"
          >
            <AppleIcon size={16} />
            {nav.getApp}
          </a>
          <button type="button" popoverTarget="site-menu" aria-label={nav.menu} className="flex h-11 w-11 items-center justify-center text-white/70 lg:hidden">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </nav>

      <div id="region-menu" popover="auto" className="menu">
        <p className="px-3 pt-2 pb-1 text-xs text-white/45">{nav.region}</p>
        <RegionList locale={locale} pageId={pageId} className="flex items-baseline justify-between gap-6 rounded-xl px-3 py-2.5 text-sm text-white/80 hover:bg-white/8 aria-[current]:text-white aria-[current]:font-semibold" />
      </div>

      <div id="site-menu" popover="auto" className="menu">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="block rounded-xl px-3 py-3 text-base text-white/85 hover:bg-white/8">
            {l.label}
          </a>
        ))}
        <a
          href={appStoreUrl(locale, "navbar_mobile")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-4 py-3 text-base font-semibold text-white"
        >
          <AppleIcon size={16} />
          {nav.getApp}
        </a>
      </div>
    </header>
  );
}

/** The same page for each country, or that language's front page where the
 *  page has not been written yet. */
export function RegionList({ locale, pageId, className }: { locale: Locale; pageId: string; className: string }) {
  const here = new Map(alternates(pageId).map((a) => [a.locale.id, a.href]));
  return (
    <ul>
      {alternates("home").map((a) => {
        const target = localeById(a.locale.id);
        return (
          <li key={target.id}>
            <a
              href={here.get(target.id) ?? a.href}
              hrefLang={target.hreflang[0]}
              lang={target.htmlLang}
              aria-current={target.id === locale.id ? "true" : undefined}
              className={className}
            >
              <span>{target.region}</span>
              <span className="text-white/45">{target.language}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
