import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import { GUIDES, GUIDES_INDEX, OG_IMAGES } from "@/lib/site";

const page = GUIDES[1];

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  alternates: { canonical: page.href },
  openGraph: { title: page.title, description: page.description, url: page.href, type: "article", images: OG_IMAGES },
};

export default function TodoOnLockScreen() {
  return (
    <ArticlePage
      page={page}
      section={GUIDES_INDEX}
      updated="2026-12-21"
      source="guide_todo"
      lead={
        <p>
          A to-do list you have to open is a to-do list you forget. Here are two ways to keep it on
          the iPhone Lock Screen, where you see it every time you pick up your phone.
        </p>
      }
    >
      <h2>1. The Reminders widget (built in)</h2>
      <p>If you already use Apple Reminders, its widget can sit under the clock.</p>
      <ol>
        <li>
          Unlock with Face ID and stay on the Lock Screen. Touch and hold it, then tap{" "}
          <strong>Customize</strong> and <strong>Lock Screen</strong>.
        </li>
        <li>
          Tap the widget area, then <strong>Reminders</strong>, and pick a widget.
        </li>
        <li>
          Tap <strong>Done</strong>.
        </li>
      </ol>
      <p>
        <strong>The limit:</strong> widgets on the Lock Screen are small. You see a few lines at
        most, and the row is shared with everything else you keep there.
      </p>

      <h2>2. Your to-do list on the wallpaper</h2>
      <p>
        With <strong>Lock Screen Studio</strong>, the list becomes part of the wallpaper, with room
        for more than a widget can hold.
      </p>
      <ol>
        <li>
          Open the app and pick the <strong>Just To-Do</strong> template (free), or add a{" "}
          <strong>To-Do</strong> panel to any template.
        </li>
        <li>
          Type your tasks in the app, or choose an <strong>Apple Reminders</strong> list as the
          source and filter it to today or the next 7 days.
        </li>
        <li>
          Add a <strong>Top 3</strong> panel if you want your three priorities for the day above
          everything else.
        </li>
        <li>
          Tap <strong>Export</strong>, then <strong>Save to Photos</strong>, and set it as your Lock
          Screen.
        </li>
      </ol>

      <h3>Checking things off</h3>
      <p>
        A wallpaper is a picture, so it doesn&apos;t change the moment you finish a task. Two things
        fill the gap:
      </p>
      <ul>
        <li>
          The <strong>Today&apos;s Todos</strong> widget on your Home Screen: tap a task to check
          it off without opening the app.
        </li>
        <li>
          The <strong>Today&apos;s Progress</strong> widget on your Lock Screen shows how many you
          have done.
        </li>
      </ul>
      <p>
        The wallpaper itself catches up at the next refresh. With the{" "}
        <Link href={GUIDES[2].href}>morning automation</Link>, every day starts with an up-to-date
        list without you touching anything.
      </p>

      <h2>Tips for a list you&apos;ll actually read</h2>
      <ul>
        <li>
          <strong>Keep it short.</strong> Five items on a Lock Screen get read; fifteen become
          wallpaper.
        </li>
        <li>
          <strong>Put today first.</strong> A Reminders list filtered to today keeps next
          week&apos;s tasks out of the way.
        </li>
        <li>
          <strong>Name three priorities.</strong> If you only did three things today, which would
          they be? That&apos;s your Top 3.
        </li>
      </ul>
      <p>
        Want your calendar there too? See{" "}
        <Link href={GUIDES[0].href}>how to put your calendar on the Lock Screen</Link>.
      </p>
    </ArticlePage>
  );
}
