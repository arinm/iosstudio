import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import { BASE_URL, GUIDES, WALLPAPERS_2027, OG_IMAGES } from "@/lib/site";

const page = WALLPAPERS_2027;
const UPDATED = "2026-12-21";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: page.href },
  openGraph: {
    title: page.title,
    description: page.description,
    url: page.href,
    type: "article",
    images: OG_IMAGES,
  },
};

// Drawn by build/appstore/wallpapers2027.py, which writes both week starts.
const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

const WALLPAPERS = [
  { name: "2027 full year", file: "2027-calendar-wallpaper-iphone" },
  ...MONTHS.map((m) => ({
    name: `${m[0].toUpperCase()}${m.slice(1)} 2027`,
    file: `${m}-2027-calendar-wallpaper-iphone`,
  })),
];

const src = (file: string, monday = false) =>
  `/wallpapers/2027/${file}${monday ? "-monday" : ""}.jpg`;

const FAQ = [
  {
    q: "Are these wallpapers free?",
    a: "Yes. Download and use them on your own phone as much as you like. Please don't resell them or post them elsewhere as your own.",
  },
  {
    q: "Will they fit my iPhone?",
    a: "They are 1320 × 2868 pixels, the iPhone 17 Pro Max screen. Every iPhone with Face ID has the same shape, so iOS fits them to smaller models without cutting off the calendar. The calendar sits below the clock and widgets and above the flashlight and camera buttons.",
  },
  {
    q: "Sunday or Monday start?",
    a: "Each wallpaper comes both ways. In the US, weeks usually start on Sunday; in most of Europe, on Monday.",
  },
  {
    q: "Can the calendar show my own events?",
    a: "Not these: they are fixed images. Lock Screen Studio builds a wallpaper from your real calendar and to-do list, and Apple Shortcuts can refresh it every morning.",
  },
];

export default function Wallpapers2027() {
  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: page.title,
      itemListElement: WALLPAPERS.map((w, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "ImageObject",
          name: `${w.name} calendar wallpaper for iPhone`,
          contentUrl: `${BASE_URL}${src(w.file)}`,
          width: 1320,
          height: 2868,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <ArticlePage
      page={page}
      updated={UPDATED}
      source="wallpapers_2027"
      lead={
        <p>
          Thirteen Lock Screen wallpapers for 2027: one for every month and one with the whole
          year. Each comes with weeks starting on Sunday or on Monday. Free, no sign-up.
        </p>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }}
      />

      <div className="note">
        <p>
          <strong>On iPhone:</strong> tap a wallpaper to open it full size, touch and hold the
          image, then tap <strong>Save to Photos</strong>. In Photos, tap{" "}
          <strong>Share</strong>, then <strong>Use as Wallpaper</strong>.
        </p>
      </div>

      <ul className="wide mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10 !pl-0 !list-none">
        {WALLPAPERS.map((w, i) => (
          <li key={w.file} className="!p-0 !m-0">
            <a href={src(w.file)} target="_blank" rel="noopener" className="block !no-underline">
              <Image
                src={src(w.file)}
                alt={`${w.name} calendar wallpaper for the iPhone Lock Screen, weeks starting on Sunday`}
                width={1320}
                height={2868}
                sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 45vw"
                priority={i < 4}
                className="w-full h-auto rounded-[1.6rem] border border-white/10"
              />
            </a>
            <p className="!mt-3 font-semibold text-white/90">{w.name}</p>
            <p className="!mt-1 text-sm">
              <a href={src(w.file)} target="_blank" rel="noopener">
                Sunday start
              </a>
              <span className="mx-2 text-white/25">·</span>
              <a href={src(w.file, true)} target="_blank" rel="noopener">
                Monday start
              </a>
            </p>
          </li>
        ))}
      </ul>

      <h2>Set it as your Lock Screen</h2>
      <ol>
        <li>Open the wallpaper you want, touch and hold it, and tap <strong>Save to Photos</strong>.</li>
        <li>
          Open <strong>Photos</strong>, tap the image, tap <strong>Share</strong>, then{" "}
          <strong>Use as Wallpaper</strong>.
        </li>
        <li>
          Leave it unzoomed: the image is already the size of the screen. Tap <strong>Add</strong>,
          then <strong>Set as Wallpaper Pair</strong> or <strong>Customize Home Screen</strong>.
        </li>
      </ol>
      <p>
        On the first of each month, come back for the next one, or put the full-year version on
        and keep it all year.
      </p>

      <h2>Questions</h2>
      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Want a calendar that updates itself?</h2>
      <p>
        A printed month is a good start, but it can&apos;t show what you have on today. Read{" "}
        <Link href={GUIDES[0].href}>how to put your calendar on the iPhone Lock Screen</Link>, or{" "}
        <Link href={GUIDES[2].href}>set up a wallpaper that changes every morning</Link>.
      </p>
    </ArticlePage>
  );
}
