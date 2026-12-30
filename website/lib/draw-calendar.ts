import { monthWeeks, type WeekStart } from "@/lib/calendar";

/** Draws a calendar wallpaper on a canvas, in the same layout as the ready-made
 *  ones (scripts/wallpapers.py). Sizes are those of a 1320-pixel-wide iPhone,
 *  scaled by `k`. */
export type Calendar = {
  width: number;
  height: number;
  year: number;
  /** 1–12, or 0 for the whole year. */
  month: number;
  weekStart: WeekStart;
  monthNames: string[];
  /** One letter per weekday, from Sunday. */
  days: string[];
  tone: "picture" | "black" | "light";
  /** Colour of the month name; the text colour when not set. */
  accent?: string;
  redSundays: boolean;
  blueSaturdays: boolean;
  /** Drawn to fill the screen, with the calendar on a frosted card. */
  picture?: CanvasImageSource & { width: number; height: number };
  font: string;
};

const PAPER = { picture: "#101222", black: "#000000", light: "#f4f2ed" };
const DARK_TEXT = { text: "#ffffff", red: "#ff8f8a", blue: "#9cc4ff" };
const LIGHT_TEXT = { text: "#1b1a26", red: "#d0342c", blue: "#2a66c8" };

/** Points kept free for the clock above and the two buttons below. */
const TOP = 245;
const BOTTOM = 110;

const MONTH = { width: 1152, height: 1080 };
const mini = { width: 324, height: 294, gapX: 40, gapY: 28 };
const yearSize = (columns: number) => {
  const rows = 12 / columns;
  return {
    columns,
    width: 100 + columns * mini.width + (columns - 1) * mini.gapX,
    height: 219 + rows * mini.height + (rows - 1) * mini.gapY,
  };
};

export function drawCalendar(canvas: HTMLCanvasElement, c: Calendar) {
  canvas.width = c.width;
  canvas.height = c.height;
  const ctx = canvas.getContext("2d")!;
  const density = c.width < 1000 ? 2 : 3;
  const free = { width: (c.width * MONTH.width) / 1320, height: c.height - (TOP + BOTTOM) * density };
  const fit = (size: { width: number; height: number }) => Math.min(free.width / size.width, free.height / size.height);
  // Three months across on a tall screen, four on a squat one.
  const year = [yearSize(3), yearSize(4)].reduce((a, b) => (fit(b) > fit(a) ? b : a));
  const size = c.month ? MONTH : year;
  const k = fit(size);
  const box = { width: size.width * k, height: size.height * k, x: (c.width - size.width * k) / 2, y: 0 };
  box.y = c.height - BOTTOM * density - box.height;

  ctx.fillStyle = PAPER[c.tone];
  ctx.fillRect(0, 0, c.width, c.height);
  if (c.picture) {
    cover(ctx, c.picture, c.width, c.height);
    frost(ctx, canvas, box, 84 * k);
  }

  ctx.save();
  ctx.translate(box.x, box.y);
  ctx.scale(k, k);
  ctx.textBaseline = "alphabetic";
  if (c.month) drawMonth(ctx, c);
  else drawYear(ctx, c, year.columns);
  ctx.restore();
}

function dayColor(c: Calendar, weekday: number): { color: string; alpha: number } {
  const tones = c.tone === "light" ? LIGHT_TEXT : DARK_TEXT;
  if (weekday === 0 && c.redSundays) return { color: tones.red, alpha: 1 };
  if (weekday === 6 && c.blueSaturdays) return { color: tones.blue, alpha: 1 };
  return { color: tones.text, alpha: weekday === 0 || weekday === 6 ? 0.62 : 1 };
}

function write(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, font: string, color: string, alpha = 1, align: CanvasTextAlign = "center") {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
  ctx.globalAlpha = 1;
}

function drawMonth(ctx: CanvasRenderingContext2D, c: Calendar) {
  const { text } = c.tone === "light" ? LIGHT_TEXT : DARK_TEXT;
  const left = 74;
  const cell = (MONTH.width - 2 * left) / 7;
  write(ctx, c.monthNames[c.month - 1], left, 172, `800 104px ${c.font}`, c.accent ?? text, 1, "left");
  write(ctx, String(c.year), MONTH.width - left, 172, `500 64px ${c.font}`, text, 0.7, "right");
  const weeks = monthWeeks(c.year, c.month, c.weekStart);
  const row = weeks.length === 6 ? 116 : weeks.length === 5 ? 139 : 150;
  for (let i = 0; i < 7; i++) {
    const weekday = (i + c.weekStart) % 7;
    const x = left + cell * (i + 0.5);
    const { color, alpha } = dayColor(c, weekday);
    write(ctx, c.days[weekday], x, 291, `700 36px ${c.font}`, color, alpha * 0.65);
    weeks.forEach((week, w) => {
      if (week[i]) write(ctx, String(week[i]), x, 317 + row * (w + 0.5) + 19, `600 54px ${c.font}`, color, alpha);
    });
  }
}

function drawYear(ctx: CanvasRenderingContext2D, c: Calendar, columns: number) {
  const { text } = c.tone === "light" ? LIGHT_TEXT : DARK_TEXT;
  write(ctx, String(c.year), 56, 120, `800 76px ${c.font}`, c.accent ?? text, 1, "left");
  const cell = mini.width / 7;
  for (let month = 1; month <= 12; month++) {
    const x = 50 + ((month - 1) % columns) * (mini.width + mini.gapX);
    const y = 171 + Math.floor((month - 1) / columns) * (mini.height + mini.gapY);
    write(ctx, c.monthNames[month - 1], x + 8, y + 34, `800 34px ${c.font}`, text, 1, "left");
    const weeks = monthWeeks(c.year, month, c.weekStart);
    for (let i = 0; i < 7; i++) {
      const weekday = (i + c.weekStart) % 7;
      const center = x + cell * (i + 0.5);
      const { color, alpha } = dayColor(c, weekday);
      write(ctx, c.days[weekday], center, y + 77, `700 19px ${c.font}`, color, alpha * 0.65);
      weeks.forEach((week, w) => {
        if (week[i]) write(ctx, String(week[i]), center, y + 90 + 34 * (w + 0.5) + 9, `600 25px ${c.font}`, color, alpha);
      });
    }
  }
}

function cover(ctx: CanvasRenderingContext2D, image: NonNullable<Calendar["picture"]>, width: number, height: number) {
  const scale = Math.max(width / image.width, height / image.height);
  const w = image.width * scale;
  const h = image.height * scale;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
}

/** A blurred, darker card. Safari has no blur on a canvas, so the picture is
 *  shrunk step by step and enlarged again, which softens it the same way. */
function frost(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, box: { x: number; y: number; width: number; height: number }, radius: number) {
  let blurred = canvas;
  const steps = [2, 4, 8, 16, 32, 16, 8, 4];
  for (const step of steps) {
    const next = document.createElement("canvas");
    next.width = Math.ceil(canvas.width / step);
    next.height = Math.ceil(canvas.height / step);
    const c = next.getContext("2d")!;
    c.imageSmoothingQuality = "high";
    c.drawImage(blurred, 0, 0, next.width, next.height);
    blurred = next;
  }
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.width, box.height, radius);
  ctx.clip();
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(blurred, 0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(12, 14, 32, 0.38)";
  ctx.fillRect(box.x, box.y, box.width, box.height);
  ctx.lineWidth = Math.max(2, radius / 21);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
  ctx.stroke();
  ctx.restore();
}
