"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Choice from "@/components/article/Choice";
import type { WeekStart } from "@/lib/calendar";
import type { Ui } from "@/lib/copy";
import { drawCalendar } from "@/lib/draw-calendar";
import { IPHONES } from "@/lib/iphones";
import { STYLES, backgroundFile, type Style } from "@/lib/wallpaper-files";

type Props = {
  labels: Ui["maker"] & { outer: string; inner: string };
  monthNames: string[];
  days: string[];
  years: number[];
  firstYear: number;
  firstDay: WeekStart;
  redSundays: boolean;
  /** For the clock drawn over the preview only. */
  date: string;
};

/** On dark and on light paper. */
const ACCENTS = {
  plain: ["#ffffff", "#1b1a26"],
  indigo: ["#a5b4fc", "#4f46e5"],
  sky: ["#7dd3fc", "#0369a1"],
  green: ["#86efac", "#15803d"],
  amber: ["#fcd34d", "#b45309"],
  rose: ["#fda4af", "#be123c"],
} as const;
type Accent = keyof typeof ACCENTS;

/** The size of this phone's screen, where the browser is on one we know. */
function thisPhone(): number {
  const [w, h] = [screen.width, screen.height].map((n) => Math.round(n * devicePixelRatio));
  const found = IPHONES.findIndex((p) => p.width === Math.min(w, h) && p.height === Math.max(w, h));
  return Math.max(found, 0);
}
const never = () => () => {};

export default function Maker({ labels, monthNames, days, years, firstYear, firstDay, redSundays, date }: Props) {
  const [show, setShow] = useState<"month" | "year">("month");
  const [year, setYear] = useState(firstYear);
  const [month, setMonth] = useState(1);
  const [weekStart, setWeekStart] = useState<WeekStart>(firstDay);
  const [style, setStyle] = useState<Style | "photo">("color");
  const [photo, setPhoto] = useState<ImageBitmap>();
  const [accent, setAccent] = useState<Accent>("plain");
  const [red, setRed] = useState(redSundays);
  const [picked, setPicked] = useState<number>();
  const detected = useSyncExternalStore(never, thisPhone, () => 0);
  const model = picked ?? detected;
  const canvas = useRef<HTMLCanvasElement>(null);

  const drawn = show === "month" ? month : 0;
  useEffect(() => {
    let current = true;
    const draw = async () => {
      const target = canvas.current;
      if (!target) return;
      let picture: ImageBitmap | HTMLImageElement | undefined = style === "photo" ? photo : undefined;
      if (style === "color") {
        const image = new Image();
        image.src = backgroundFile(drawn);
        await image.decode();
        picture = image;
      }
      const font = getComputedStyle(target).fontFamily;
      await Promise.all(["500", "600", "700", "800"].map((weight) => document.fonts.load(`${weight} 40px ${font}`)));
      if (!current) return;
      const tone = style === "black" || style === "light" ? style : "picture";
      drawCalendar(target, {
        ...{ width: IPHONES[model].width, height: IPHONES[model].height },
        ...{ year, month: drawn, weekStart, monthNames, days, tone, picture, font },
        accent: accent === "plain" ? undefined : ACCENTS[accent][tone === "light" ? 1 : 0],
        redSundays: red,
        blueSaturdays: red && redSundays,
      });
    };
    draw().catch(console.error);
    return () => {
      current = false;
    };
  }, [accent, days, drawn, model, monthNames, photo, red, redSundays, style, weekStart, year]);

  const save = async () => {
    const flat = style === "black" || style === "light";
    const type = flat ? "image/png" : "image/jpeg";
    const blob = await new Promise<Blob | null>((done) => canvas.current!.toBlob(done, type, 0.92));
    if (!blob) return;
    const name = `calendar-${year}${drawn ? `-${String(drawn).padStart(2, "0")}` : ""}.${flat ? "png" : "jpg"}`;
    const file = new File([blob], name, { type });
    // On a phone the share sheet has "Save Image", which goes to Photos; a
    // download would land in Files.
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
        return;
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
      }
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
  };

  const starts: { value: WeekStart; label: string }[] = [
    { value: 0, label: labels.sunday },
    { value: 1, label: labels.monday },
  ];

  return (
    <div className="wide mt-10 grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_300px] md:gap-16 lg:px-10">
      <div className="relative mx-auto w-[230px] md:sticky md:top-24 md:order-2 md:w-full">
        <canvas
          ref={canvas}
          width={IPHONES[model].width}
          height={IPHONES[model].height}
          role="img"
          aria-label={labels.preview}
          className="block h-auto w-full rounded-[2.4rem] border-2 border-white/12"
        />
        <div aria-hidden="true" className={`@container absolute inset-x-0 top-[8%] text-center ${style === "light" ? "text-neutral-900" : "text-white"}`}>
          <p className="!mt-0 text-[5.5cqw] !leading-tight font-semibold !text-current">{date}</p>
          <p className="!mt-0 text-[25cqw] !leading-none font-semibold tracking-tight !text-current">9:41</p>
        </div>
      </div>

      <form className="maker" onSubmit={(e) => e.preventDefault()}>
        <Choice
          legend={labels.show}
          value={show}
          onChange={setShow}
          options={[
            { value: "month", label: labels.month },
            { value: "year", label: labels.year },
          ]}
        />
        <div className="flex flex-wrap gap-5">
          {show === "month" && (
            <label className="field">
              <span>{labels.whichMonth}</span>
              <select value={month} onChange={(e) => setMonth(Number(e.target.value))}>
                {monthNames.map((name, i) => (
                  <option key={name} value={i + 1}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label className="field">
            <span>{labels.whichYear}</span>
            <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
              {years.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </label>
        </div>
        <Choice legend={labels.start} value={weekStart} onChange={setWeekStart} options={firstDay ? [...starts].reverse() : starts} />
        <Choice
          legend={labels.style}
          value={style}
          onChange={setStyle}
          options={[...STYLES, "photo" as const].map((value) => ({ value, label: labels[value] }))}
        />
        {style === "photo" && (
          <label className="file">
            <span>{labels.choosePhoto}</span>
            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (file) setPhoto(await createImageBitmap(file));
              }}
            />
          </label>
        )}
        <fieldset className="swatches">
          <legend>{labels.accent}</legend>
          <div>
            {(Object.keys(ACCENTS) as Accent[]).map((id) => (
              <label key={id} title={labels.accents[id]}>
                <input type="radio" name="accent" aria-label={labels.accents[id]} checked={accent === id} onChange={() => setAccent(id)} />
                <span style={{ background: ACCENTS[id][0] }} />
              </label>
            ))}
          </div>
        </fieldset>
        <label className="check">
          <input type="checkbox" checked={red} onChange={(e) => setRed(e.target.checked)} />
          <span>{labels.redSundays}</span>
        </label>
        <label className="field">
          <span>{labels.model}</span>
          <select value={model} onChange={(e) => setPicked(Number(e.target.value))}>
            {IPHONES.map((size, i) => (
              <option key={size.width} value={i}>
                {size.duo ? labels[size.duo] : size.models.join(", ")}
              </option>
            ))}
          </select>
        </label>
        <div>
          <button type="button" onClick={save} className="rounded-full bg-indigo-600 px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-indigo-500">
            {labels.save}
          </button>
          <p className="!mt-4 text-sm">{labels.hint}</p>
          <p className="!mt-1 text-sm">{labels.privacy}</p>
        </div>
      </form>
    </div>
  );
}
