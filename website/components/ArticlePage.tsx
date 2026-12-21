import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { appStoreUrl } from "@/lib/links";
import { BASE_URL, GUIDES, WALLPAPERS_2027, type PageLink } from "@/lib/site";


type Props = {
  page: PageLink;
  /** "Guides" pages sit under /guides in the breadcrumb; others under Home. */
  section?: PageLink;
  lead: React.ReactNode;
  /** Last real change, ISO date, for the page and its structured data. */
  updated: string;
  /** UTM medium for the App Store links on this page. */
  source: string;
  children: React.ReactNode;
};

export default function ArticlePage({ page, section, lead, updated, source, children }: Props) {
  const crumbs = [{ href: "/", label: "Home" }, ...(section ? [{ href: section.href, label: "Guides" }] : [])];
  const related = [WALLPAPERS_2027, ...GUIDES].filter((p) => p.href !== page.href);
  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.title,
      description: page.description,
      dateModified: updated,
      mainEntityOfPage: `${BASE_URL}${page.href}`,
      author: { "@type": "Organization", name: "Lock Screen Studio", url: BASE_URL },
      publisher: { "@type": "Organization", name: "Lock Screen Studio", url: BASE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [...crumbs, { href: page.href, label: page.label }].map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.label,
        item: `${BASE_URL}${c.href === "/" ? "" : c.href}`,
      })),
    },
  ];

  return (
    <>
      <Navbar />
      <main className="px-6 pt-28 pb-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }}
        />
        <div className="max-w-3xl mx-auto">
          <nav aria-label="Breadcrumb" className="text-sm text-white/40">
            {crumbs.map((c) => (
              <span key={c.href}>
                <Link href={c.href} className="hover:text-white/70 transition-colors">
                  {c.label}
                </Link>
                <span className="mx-2">/</span>
              </span>
            ))}
            <span className="text-white/60">{page.label}</span>
          </nav>

          <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            {page.title}
          </h1>
          <div className="mt-5 text-lg text-white/60 leading-relaxed">{lead}</div>
          <p className="mt-4 text-sm text-white/30">
            Updated{" "}
            {new Date(updated).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
              timeZone: "UTC",
            })}
          </p>
        </div>

        <div className="article mt-12">{children}</div>

        <div className="max-w-3xl mx-auto">
          <AppCallout source={source} />

          <section className="mt-20">
            <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider">
              More for your Lock Screen
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {related.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="block h-full rounded-2xl border border-white/8 bg-white/[0.03] p-5 hover:bg-white/[0.06] transition-colors"
                  >
                    <span className="font-semibold text-white/90">{p.title}</span>
                    <span className="mt-2 block text-sm text-white/40 leading-relaxed">
                      {p.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function AppCallout({ source }: { source: string }) {
  return (
    <aside className="mt-16 rounded-3xl border border-indigo-400/20 bg-indigo-500/[0.07] p-8">
      <div className="flex items-start gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/app-icon.png" alt="" width={56} height={56} className="rounded-2xl shrink-0" />
        <div>
          <p className="text-lg font-semibold text-white">
            Your real calendar and to-dos, on your Lock Screen
          </p>
          <p className="mt-2 text-white/55 leading-relaxed">
            Lock Screen Studio turns today&apos;s events, your to-do list and your
            priorities into a wallpaper, and with Apple Shortcuts it builds a fresh one every
            morning. Works with iCloud, Google and Outlook calendars. No account, no ads.
          </p>
          <a
            href={appStoreUrl(source)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors"
          >
            Download on the App Store
          </a>
        </div>
      </div>
    </aside>
  );
}
