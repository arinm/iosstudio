import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AppCallout } from "@/components/ArticlePage";
import { GUIDES, GUIDES_INDEX, OG_IMAGES, WALLPAPERS_2027 } from "@/lib/site";

export const metadata: Metadata = {
  title: GUIDES_INDEX.title,
  description: GUIDES_INDEX.description,
  alternates: { canonical: GUIDES_INDEX.href },
  // Without its own, the page inherits the home page's card and og:url.
  openGraph: {
    title: GUIDES_INDEX.title,
    description: GUIDES_INDEX.description,
    url: GUIDES_INDEX.href,
    type: "website",
    images: OG_IMAGES,
  },
};

export default function GuidesIndex() {
  return (
    <>
      <Navbar />
      <main className="px-6 pt-28 pb-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            {GUIDES_INDEX.title}
          </h1>
          <p className="mt-5 text-lg text-white/60 leading-relaxed">{GUIDES_INDEX.description}</p>

          <ul className="mt-12 space-y-4">
            {[...GUIDES, WALLPAPERS_2027].map((g) => (
              <li key={g.href}>
                <Link
                  href={g.href}
                  className="block rounded-2xl border border-white/8 bg-white/[0.03] p-6 hover:bg-white/[0.06] transition-colors"
                >
                  <span className="text-lg font-semibold text-white/90">{g.title}</span>
                  <span className="mt-2 block text-white/45 leading-relaxed">{g.description}</span>
                </Link>
              </li>
            ))}
          </ul>

          <AppCallout source="guides_index" />
        </div>
      </main>
      <Footer />
    </>
  );
}
