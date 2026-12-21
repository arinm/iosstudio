import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import { GUIDES, GUIDES_INDEX, WALLPAPERS_2027, OG_IMAGES } from "@/lib/site";

const page = GUIDES[0];

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  alternates: { canonical: page.href },
  openGraph: { title: page.title, description: page.description, url: page.href, type: "article", images: OG_IMAGES },
};

export default function CalendarOnLockScreen() {
  return (
    <ArticlePage
      page={page}
      section={GUIDES_INDEX}
      updated="2026-12-21"
      source="guide_calendar"
      lead={
        <p>
          There are three ways to see your calendar without unlocking your iPhone: Apple&apos;s own
          Calendar widget, your whole day drawn on the wallpaper, or a monthly calendar wallpaper.
          They work on iOS 26 and iOS 27.
        </p>
      }
    >
      <h2>1. Apple&apos;s Calendar widget (built in)</h2>
      <p>
        The quickest option. It shows your next event and needs nothing installed.
      </p>
      <ol>
        <li>
          Unlock your iPhone with Face ID, but stay on the Lock Screen. Touch and hold it until{" "}
          <strong>Customize</strong> appears, then tap it.
        </li>
        <li>
          Tap <strong>Lock Screen</strong>, then tap the widget area to open{" "}
          <strong>Add Widgets</strong>.
        </li>
        <li>
          Tap <strong>Calendar</strong> and pick a widget. The wide one shows your next event.
        </li>
        <li>
          Close the widget list and tap <strong>Done</strong>.
        </li>
      </ol>
      <p>
        <strong>The limit:</strong> the widget row holds at most four small widgets or two wide
        ones, and the Calendar widget shows one event at a time. You see what&apos;s next, not your
        day, and there is no month view.
      </p>

      <h2>2. Your whole day on the wallpaper</h2>
      <p>
        If you want to see every event today, or the month with your busy days marked, it has to
        be part of the wallpaper itself. That&apos;s what{" "}
        <strong>Lock Screen Studio</strong> does: it reads your calendars and draws today&apos;s
        agenda onto a wallpaper.
      </p>
      <ol>
        <li>
          Install Lock Screen Studio and allow access to your calendars when asked.
        </li>
        <li>
          Pick a template with an agenda, such as <strong>Minimal Agenda</strong> or{" "}
          <strong>Today Dashboard</strong> (both free).
        </li>
        <li>
          Tap <strong>Export</strong>, then <strong>Save to Photos</strong>, and set the image as
          your Lock Screen wallpaper.
        </li>
        <li>
          So you don&apos;t have to do this every day,{" "}
          <Link href={GUIDES[2].href}>add the morning automation</Link>: Apple Shortcuts then
          builds a new wallpaper at 7:00 and puts it on your Lock Screen by itself.
        </li>
      </ol>
      <div className="note">
        <p>
          <strong>Google or Outlook calendar?</strong> Add the account on your iPhone first:{" "}
          <strong>Settings → Apps → Calendar → Calendar Accounts</strong>. Every calendar iOS can see
          shows up on the wallpaper, iCloud, Google, Outlook and Exchange alike.
        </p>
      </div>
      <p>
        The month grid with dots on your busy days is part of Pro. Today&apos;s agenda, to-dos,
        countdowns and the daily automation are free.
      </p>

      <h2>3. A monthly calendar wallpaper</h2>
      <p>
        If you only want to know what date the 14th falls on, a plain month calendar is enough. We
        made <Link href={WALLPAPERS_2027.href}>free 2027 calendar wallpapers</Link> for every month,
        plus one with the whole year, with weeks starting on Sunday or Monday.
      </p>

      <h2>Which one should you use?</h2>
      <ul>
        <li>
          <strong>You only need the next meeting:</strong> Apple&apos;s Calendar widget.
        </li>
        <li>
          <strong>You want your whole day, without opening anything:</strong> your agenda on the
          wallpaper, refreshed every morning.
        </li>
        <li>
          <strong>You want the dates of the month:</strong> a monthly calendar wallpaper.
        </li>
      </ul>
      <p>
        You can combine them: the widget for what&apos;s next, the wallpaper for everything else.
      </p>
    </ArticlePage>
  );
}
