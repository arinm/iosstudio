/** Every page the site can have in every language. The text lives in
 *  `content/<locale>/pages/<id>.md`; a language without the file simply does
 *  not have the page yet, and is left out of its hreflang and sitemap. */
export type PageKind = "article" | "guides";

export type PageDef = {
  id: string;
  kind: PageKind;
  /** Sits under Guides in the breadcrumb and in the guides index. */
  guide?: boolean;
  /** utm_medium of the App Store links on the page. */
  source: string;
  priority: number;
};

export const PAGES: PageDef[] = [
  { id: "wallpapers-2027", kind: "article", source: "wallpapers_2027", priority: 0.9 },
  { id: "calendar-maker", kind: "article", source: "calendar_maker", priority: 0.9 },
  { id: "templates", kind: "article", source: "templates", priority: 0.8 },
  { id: "wallpaper-sizes", kind: "article", source: "wallpaper_sizes", priority: 0.7 },
  { id: "guides", kind: "guides", source: "guides_index", priority: 0.6 },
  { id: "calendar", kind: "article", guide: true, source: "guide_calendar", priority: 0.8 },
  { id: "todo", kind: "article", guide: true, source: "guide_todo", priority: 0.8 },
  { id: "automation", kind: "article", guide: true, source: "guide_automation", priority: 0.8 },
  { id: "google-outlook", kind: "article", guide: true, source: "guide_google_outlook", priority: 0.7 },
  { id: "reminders", kind: "article", guide: true, source: "guide_reminders", priority: 0.7 },
  { id: "countdown", kind: "article", guide: true, source: "guide_countdown", priority: 0.7 },
  { id: "notes", kind: "article", guide: true, source: "guide_notes", priority: 0.7 },
  { id: "class-schedule", kind: "article", guide: true, source: "guide_class_schedule", priority: 0.7 },
  { id: "widget-vs-wallpaper", kind: "article", guide: true, source: "guide_widget_vs_wallpaper", priority: 0.6 },
  { id: "troubleshooting", kind: "article", guide: true, source: "guide_troubleshooting", priority: 0.7 },
  { id: "year-in-pixels", kind: "article", guide: true, source: "guide_year_in_pixels", priority: 0.7 },
];

export const pageDef = (id: string) => PAGES.find((p) => p.id === id);
