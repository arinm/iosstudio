export const BASE_URL = "https://www.lockscreenstudio.com";

export type PageLink = {
  href: string;
  title: string;
  /** Shorter label for menus and the footer. */
  label: string;
  description: string;
};

export const WALLPAPERS_2027: PageLink = {
  href: "/2027-calendar-wallpapers",
  title: "Free 2027 Calendar Wallpapers for iPhone",
  label: "2027 calendar wallpapers",
  description:
    "Thirteen free 2027 calendar wallpapers for the iPhone Lock Screen: one for every month and one with the whole year, with weeks starting on Sunday or Monday.",
};

export const GUIDES_INDEX: PageLink = {
  href: "/guides",
  title: "iPhone Lock Screen Guides",
  label: "All guides",
  description:
    "Short guides for the iPhone Lock Screen: your calendar, your to-do list, a wallpaper that changes itself every morning, and Year in Pixels.",
};

export const GUIDES: PageLink[] = [
  {
    href: "/guides/calendar-on-iphone-lock-screen",
    title: "How to Put Your Calendar on the iPhone Lock Screen",
    label: "Calendar on your Lock Screen",
    description:
      "Three ways to see your calendar on the iPhone Lock Screen in iOS 26 and iOS 27: Apple's Calendar widget, your whole day on the wallpaper, or a monthly calendar wallpaper.",
  },
  {
    href: "/guides/to-do-list-on-iphone-lock-screen",
    title: "How to Put a To-Do List on Your iPhone Lock Screen",
    label: "To-do list on your Lock Screen",
    description:
      "Keep your to-do list in sight on the iPhone Lock Screen: the Reminders widget, or your tasks and top priorities right on the wallpaper.",
  },
  {
    href: "/guides/change-wallpaper-automatically-iphone",
    title: "How to Change Your iPhone Wallpaper Automatically Every Morning",
    label: "Change your wallpaper automatically",
    description:
      "Set up an Apple Shortcuts automation that builds a fresh Lock Screen wallpaper every morning and applies it without asking. Steps for iOS 26 and iOS 27.",
  },
  {
    href: "/guides/year-in-pixels-iphone",
    title: "Year in Pixels on iPhone: Your Year on the Home and Lock Screen",
    label: "Year in Pixels on iPhone",
    description:
      "Track your year one square per day on the iPhone Home Screen and Lock Screen, and how a Year in Pixels differs from a life calendar.",
  },
];

/** The site-wide share card (app/opengraph-image.tsx). A page that sets its
 *  own `openGraph` replaces the inherited one, image included, so it has to
 *  name the card again. */
export const OG_IMAGES = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Lock Screen Studio" }];
