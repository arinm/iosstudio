/** Screen sizes in pixels, newest first, from Apple's spec pages. One list for
 *  the sizes table and the wallpaper maker; `models` are Apple's own names, the
 *  same in every language. `duo` marks the two screens of the iPhone Duo, whose
 *  labels are in ui.json. */
export type ScreenSize = { width: number; height: number; models: string[]; duo?: "outer" | "inner" };

export const IPHONES: ScreenSize[] = [
  { width: 1320, height: 2868, models: ["iPhone 18 Pro Max", "iPhone 17 Pro Max", "iPhone 16 Pro Max"] },
  { width: 1398, height: 2034, models: [], duo: "outer" },
  { width: 1878, height: 2670, models: [], duo: "inner" },
  { width: 1206, height: 2622, models: ["iPhone 18 Pro", "iPhone 17 Pro", "iPhone 17", "iPhone 16 Pro"] },
  { width: 1260, height: 2736, models: ["iPhone Air"] },
  { width: 1290, height: 2796, models: ["iPhone 16 Plus", "iPhone 15 Pro Max", "iPhone 15 Plus", "iPhone 14 Pro Max"] },
  { width: 1179, height: 2556, models: ["iPhone 16", "iPhone 15 Pro", "iPhone 15", "iPhone 14 Pro"] },
  { width: 1284, height: 2778, models: ["iPhone 14 Plus", "iPhone 13 Pro Max", "iPhone 12 Pro Max"] },
  { width: 1170, height: 2532, models: ["iPhone 17e", "iPhone 16e", "iPhone 14", "iPhone 13 Pro", "iPhone 13", "iPhone 12 Pro", "iPhone 12"] },
  { width: 1080, height: 2340, models: ["iPhone 13 mini", "iPhone 12 mini"] },
  { width: 1242, height: 2688, models: ["iPhone 11 Pro Max", "iPhone XS Max"] },
  { width: 1125, height: 2436, models: ["iPhone 11 Pro", "iPhone XS", "iPhone X"] },
  { width: 828, height: 1792, models: ["iPhone 11", "iPhone XR"] },
  { width: 750, height: 1334, models: ["iPhone SE (2022)", "iPhone SE (2020)", "iPhone 8"] },
];
