import type { Metadata } from "next";
import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import { GUIDES, GUIDES_INDEX, OG_IMAGES } from "@/lib/site";

const page = GUIDES[2];

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  alternates: { canonical: page.href },
  openGraph: { title: page.title, description: page.description, url: page.href, type: "article", images: OG_IMAGES },
};

// The steps follow the app's own Shortcuts guide (ShortcutsGuideView.swift),
// whose control names were checked against Apple's Shortcuts on iOS 26 and 27.

export default function ChangeWallpaperAutomatically() {
  return (
    <ArticlePage
      page={page}
      section={GUIDES_INDEX}
      updated="2026-12-21"
      source="guide_automation"
      lead={
        <p>
          Your iPhone can put a new wallpaper on your Lock Screen every morning by itself, with
          today&apos;s events and to-dos already on it. You set it up once in Apple&apos;s free{" "}
          <strong>Shortcuts</strong> app, in about two minutes.
        </p>
      }
    >
      <h2>What you need</h2>
      <ul>
        <li>The <strong>Shortcuts</strong> app, which comes with every iPhone.</li>
        <li>
          <strong>Lock Screen Studio</strong>, which adds the action that draws the wallpaper:{" "}
          <strong>Generate Today&apos;s Wallpaper</strong>. It works with the free templates.
        </li>
        <li>
          A <strong>regular photo</strong> as your current Lock Screen. Shortcuts can&apos;t
          replace a Photo Shuffle, Live Photo, Weather, Astronomy or plain-colour wallpaper. Set any
          normal photo once and the automation takes it from there.
        </li>
      </ul>

      <h2>On iOS 27</h2>
      <ol>
        <li>Open the <strong>Shortcuts</strong> app.</li>
        <li>
          Tap <strong>New Shortcut</strong>. It opens a &ldquo;Describe a Shortcut&rdquo; box first:
          tap <strong>Edit</strong> in the top right for the manual editor.
        </li>
        <li>
          In the action list along the bottom, tap <strong>Automation</strong>. The list narrows to
          triggers, grouped under <strong>Daily Routine</strong>, <strong>Location</strong> and so
          on.
        </li>
        <li>
          Pick <strong>Time of Day</strong>, under <strong>Daily Routine</strong>. Tap the blue{" "}
          <strong>Time</strong> and set it to something like <strong>7:00 AM</strong>, then tap the{" "}
          <strong>chevron</strong> beside it to check that <strong>Repeat</strong> says{" "}
          <strong>Every Day</strong>.
        </li>
        <li>
          Add the action <strong>Generate Today&apos;s Wallpaper</strong>. Search for it and pick the
          row with the Lock Screen Studio icon.
        </li>
        <li>
          Add <strong>Set Wallpaper Photo</strong> right below it, targeting{" "}
          <strong>Lock Screen</strong>. It picks up the image from the step above.
        </li>
        <li>
          <strong>Don&apos;t skip this one:</strong> open that action&apos;s options and turn{" "}
          <strong>Show Preview</strong> off. Left on, iOS asks you to confirm the new wallpaper every
          single morning.
        </li>
        <li>
          Tap the <strong>chevron</strong> on the trigger. Leave <strong>Automation</strong> on and
          turn <strong>Notify</strong> off, so it doesn&apos;t announce itself every morning.
        </li>
        <li>
          Tap <strong>Back</strong>. There is no save button: changes apply as you make them.
        </li>
      </ol>
      <div className="note">
        <p>
          <strong>Tired of the &ldquo;Describe a Shortcut&rdquo; box?</strong>{" "}
          <strong>Settings → Apps → Shortcuts → Open shortcuts to → Editor</strong> makes the editor
          the default.
        </p>
      </div>

      <h2>On iOS 26</h2>
      <ol>
        <li>Open the <strong>Shortcuts</strong> app.</li>
        <li>
          Tap the <strong>Automation</strong> tab at the bottom, then{" "}
          <strong>New Automation</strong> (or <strong>+</strong> in the top right if you already
          have some).
        </li>
        <li>
          Pick <strong>Time of Day</strong>, set a time like <strong>7:00 AM</strong>, and under{" "}
          <strong>Repeat</strong> make sure <strong>Daily</strong> is selected.
        </li>
        <li>
          Choose <strong>Run Immediately</strong>. The default, <strong>Run After
          Confirmation</strong>, would ask you to approve it every morning.
        </li>
        <li>
          Add the action <strong>Generate Today&apos;s Wallpaper</strong>, then{" "}
          <strong>Set Wallpaper Photo</strong> right below it, targeting{" "}
          <strong>Lock Screen</strong>.
        </li>
        <li>
          Open the options of <strong>Set Wallpaper Photo</strong> and turn{" "}
          <strong>Show Preview</strong> off. Then save.
        </li>
      </ol>

      <h2>Check that it works</h2>
      <p>
        You don&apos;t have to wait until tomorrow. Open the shortcut and tap the{" "}
        <strong>▶</strong> button to run it now, then lock your iPhone: the new wallpaper should
        already be there.
      </p>
      <ul>
        <li>
          <strong>Asked to confirm the change?</strong> <strong>Show Preview</strong> inside{" "}
          <strong>Set Wallpaper Photo</strong> is still on.
        </li>
        <li>
          <strong>Can&apos;t find the action?</strong> It&apos;s called{" "}
          <strong>Set Wallpaper Photo</strong>, not &ldquo;Set Wallpaper&rdquo;. Searching for
          either finds it.
        </li>
        <li>
          <strong>Wallpaper didn&apos;t change?</strong> Check that{" "}
          <strong>Set Wallpaper Photo</strong> sits directly below the generate step and targets{" "}
          <strong>Lock Screen</strong>. If its image slot looks empty, tap it and pick the result of
          the step above.
        </li>
        <li>
          <strong>&ldquo;Photos cannot be set on the selected wallpaper&rdquo;?</strong> Your current
          Lock Screen isn&apos;t a regular photo. Set a normal photo once, then run it again.
        </li>
      </ul>

      <h2>Other triggers worth trying</h2>
      <p>The same two actions work with any trigger Shortcuts offers:</p>
      <ul>
        <li>
          <strong>Alarm → Is Stopped:</strong> stop your alarm and unlock to a fresh Lock Screen.
        </li>
        <li>
          <strong>A Focus turning on:</strong> a work wallpaper when Work Focus starts.
        </li>
        <li>
          <strong>Arrive at a location:</strong> your meetings on screen as you walk into work.
          Location automations need{" "}
          <strong>
            Settings → Privacy &amp; Security → Location Services → System Services → Alerts &amp;
            Shortcuts Automations
          </strong>{" "}
          turned on.
        </li>
        <li>
          <strong>Sunset:</strong> pick <strong>Time of Day</strong>, then <strong>Sunset</strong>,
          for a darker wallpaper in the evening.
        </li>
      </ul>
      <p>
        What ends up on the wallpaper is up to you: see{" "}
        <Link href={GUIDES[0].href}>your calendar on the Lock Screen</Link> and{" "}
        <Link href={GUIDES[1].href}>your to-do list on the Lock Screen</Link>.
      </p>
    </ArticlePage>
  );
}
