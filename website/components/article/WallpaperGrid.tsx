"use client";

import { useState } from "react";
import Choice from "@/components/article/Choice";
import type { WeekStart } from "@/lib/calendar";
import type { Ui } from "@/lib/copy";
import { STYLES, wallpaperFiles, type Style } from "@/lib/wallpaper-files";

type Item = {
  name: string;
  alt: string;
  base: { folder: string; file: string };
  page?: { href: string; label: string };
};

/** All 13 wallpapers, in the background and week start picked above them. */
export default function WallpaperGrid({ items, labels, firstDay }: { items: Item[]; labels: Ui["wallpapers"]; firstDay: WeekStart }) {
  const [style, setStyle] = useState<Style>("color");
  const [start, setStart] = useState<WeekStart>(firstDay);
  const starts: { value: WeekStart; label: string }[] = [
    { value: 0, label: labels.sunday },
    { value: 1, label: labels.monday },
  ];

  return (
    <div className="wide mt-10">
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
        <Choice legend={labels.style} value={style} onChange={setStyle} options={STYLES.map((value) => ({ value, label: labels[value] }))} />
        <Choice legend={labels.start} value={start} onChange={setStart} options={firstDay ? [...starts].reverse() : starts} />
      </div>
      <div className="mt-9 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => {
          const { src, thumb } = wallpaperFiles(item.base, style, start);
          return (
            <div key={item.name}>
              <a href={src} target="_blank" rel="noopener" className="block !no-underline">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumb}
                  alt={item.alt}
                  width={480}
                  height={1043}
                  loading={i < 2 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-auto w-full rounded-[1.6rem] border border-white/10"
                />
              </a>
              <p className="!mt-3 font-semibold !text-white/90">{item.name}</p>
              {item.page && (
                <p className="!mt-0.5 text-sm">
                  <a href={item.page.href} className="inline-block py-1">
                    {item.page.label}
                  </a>
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
