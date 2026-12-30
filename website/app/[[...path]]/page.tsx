import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Article from "@/components/article/Article";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import SuggestLanguage from "@/components/SuggestLanguage";
import Hero from "@/components/home/Hero";
import { Auto, Cta, Customize, Faq, FreeStuff, HowItWorks, Templates, Widget } from "@/components/home/Sections";
import Showcase from "@/components/home/Showcase";
import { alternates, getHome, getPages, homeHref, liveLocales, pageByPath } from "@/lib/content";
import { localeOfPath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { homeData } from "@/lib/structured";

type Props = { params: Promise<{ path?: string[] }> };

export const dynamicParams = false;

/** Every page of every language: the home pages, then what is in content/. */
export function generateStaticParams() {
  return liveLocales().flatMap((locale) =>
    [homeHref(locale), ...[...getPages(locale).values()].map((p) => p.href)].map((href) => ({
      path: href.split("/").filter(Boolean),
    })),
  );
}

async function resolve({ params }: Props) {
  const path = (await params).path ?? [];
  const locale = localeOfPath(path);
  const isHome = `/${path.join("/")}` === homeHref(locale);
  const page = isHome ? undefined : pageByPath(locale, path);
  if (!isHome && !page) notFound();
  return { locale, page };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { locale, page } = await resolve(props);
  if (page) return pageMetadata(locale, { ...page, imageAlt: page.h1 });
  const { title, description, hero } = getHome(locale);
  return pageMetadata(locale, { id: "home", href: homeHref(locale), title, description, imageAlt: hero.alt });
}

export default async function Page(props: Props) {
  const { locale, page } = await resolve(props);
  const id = page?.id ?? "home";
  return (
    <>
      <Navbar locale={locale} pageId={id} />
      {page ? (
        <Article locale={locale} page={page} />
      ) : (
        <main>
          <JsonLd data={homeData(locale)} />
          <Hero locale={locale} />
          <Showcase locale={locale} />
          <Auto locale={locale} />
          <Widget locale={locale} />
          <Customize locale={locale} />
          <Templates locale={locale} />
          <HowItWorks locale={locale} />
          <FreeStuff locale={locale} />
          <Faq locale={locale} />
          <Cta locale={locale} />
        </main>
      )}
      <Footer locale={locale} pageId={id} />
      <SuggestLanguage
        current={locale.id}
        options={alternates(id).map((a) => ({ id: a.locale.id, href: a.href, lang: a.locale.htmlLang, ...a.locale.suggest }))}
      />
    </>
  );
}
