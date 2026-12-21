import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import { GUIDES, GUIDES_INDEX, OG_IMAGES } from "@/lib/site";

const page = GUIDES[3];

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  alternates: { canonical: page.href },
  openGraph: { title: page.title, description: page.description, url: page.href, type: "article", images: OG_IMAGES },
};

export default function YearInPixels() {
  return (
    <ArticlePage
      page={page}
      section={GUIDES_INDEX}
      updated="2026-12-21"
      source="guide_year_in_pixels"
      lead={
        <p>
          A Year in Pixels is the whole year as a grid, one small square per day, filled in on the
          days you did the thing you care about. On iPhone it can live on your Home Screen and your
          Lock Screen, so you see the year take shape without opening anything.
        </p>
      }
    >
      <h2>Year in Pixels or life calendar?</h2>
      <p>
        They look alike but answer different questions. A <strong>life calendar</strong> draws a
        whole life in weeks, often 90 rows of 52, and shades the weeks already gone. It&apos;s a
        reminder that time is finite. A <strong>Year in Pixels</strong> covers one year, one square
        per day, and fills in what you actually did. It&apos;s a habit tracker you can see at a
        glance.
      </p>
      <p>
        The second one is the one you can change day by day, so it&apos;s the one this guide is
        about.
      </p>

      <h2>On your Home Screen: the Your Year widget</h2>
      <p>
        <strong>Lock Screen Studio</strong> includes a free full-page widget called{" "}
        <strong>Your Year</strong>, for iOS 27. It shows:
      </p>
      <ul>
        <li>the year as 12 rows of up to 31 squares, one row per month;</li>
        <li>this month up close, with today outlined;</li>
        <li>your current streak and how many active days you&apos;ve had this year.</li>
      </ul>
      <p>
        A day fills in when you check off at least one to-do, and gets darker the more you finish.
        Future days stay empty, so the grid always reads as one full year.
      </p>
      <ol>
        <li>
          Touch and hold an empty spot on your Home Screen, tap <strong>Edit</strong>, then{" "}
          <strong>Add Widget</strong>.
        </li>
        <li>
          Search for <strong>Lock Screen Studio</strong> and pick <strong>Your Year</strong>.
        </li>
        <li>
          Add your to-dos in the app and check them off there or from the{" "}
          <strong>Today&apos;s Todos</strong> widget. The grid follows.
        </li>
      </ol>

      <h2>On your Lock Screen</h2>
      <p>
        The <strong>Consistency</strong> panel puts the same idea on your wallpaper: recent weeks
        as a heatmap, plus your streak. It can count completed to-dos or your daily steps from
        Apple Health. With the{" "}
        <Link href={GUIDES[2].href}>morning automation</Link>, it&apos;s redrawn every day. The
        Consistency panel is part of Pro.
      </p>

      <h2>In the app</h2>
      <p>
        The <strong>History</strong> screen (the chart button at the top of the template gallery)
        shows your current and longest streak, your total, and the last 13 weeks as a heatmap. It
        is free.
      </p>

      <h2>Start on January 1</h2>
      <p>
        The grid starts empty on the first day of the year, so January is the easiest time to
        begin. One small to-do a day is enough to fill a square. Aim to fill all 31 in January and
        the rest of the year gets easier to see, and to keep going.
      </p>
      <p>
        If you&apos;d rather keep a calendar on your Lock Screen, take one of our{" "}
        <Link href="/2027-calendar-wallpapers">free 2027 calendar wallpapers</Link>.
      </p>
    </ArticlePage>
  );
}
