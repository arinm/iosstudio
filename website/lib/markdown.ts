/** A small, strict subset of Markdown for the pages in `content/`. Anything it
 *  does not know throws, so a typo in a translation fails the build instead of
 *  showing up on the site. */

export type Phone = { src: string; alt: string; caption: string };

export type Block =
  | { type: "h2" | "h3"; text: string; id: string }
  | { type: "p"; text: string }
  | { type: "ol" | "ul"; items: string[] }
  | { type: "note"; paragraphs: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "phones"; items: Phone[] }
  | { type: "faq"; items: { q: string; a: string }[] }
  | { type: "widget"; name: string; arg: string };

export type Doc = { meta: Record<string, string>; lead: string; blocks: Block[] };

const WIDGETS = ["wallpapers", "months", "maker", "templates", "sizes", "clip"];

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFC")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

/** `**bold**` and `[text](page)` removed: for structured data and headings. */
export function plain(text: string): string {
  return text.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

const cells = (row: string) =>
  row
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

export function parse(source: string, file: string): Doc {
  const fail = (message: string): never => {
    throw new Error(`${file}: ${message}`);
  };
  const front = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source.replace(/\r\n/g, "\n"));
  if (!front) return fail("no front matter");

  const meta: Record<string, string> = {};
  for (const line of front[1].split("\n")) {
    const at = line.indexOf(":");
    if (at < 1) fail(`bad front matter line "${line}"`);
    meta[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }

  const blocks: Block[] = [];
  const ids = new Set<string>();
  // Blank lines separate blocks; `::faq` and `::phones` run to `::end`.
  const chunks = front[2].trim().split(/\n{2,}/);
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i].trim();
    if (!chunk) continue;
    const lines = chunk.split("\n");

    if (chunk.startsWith("::")) {
      const [name, ...rest] = lines[0].slice(2).split(" ");
      if (name === "phones") {
        if (lines.at(-1) !== "::end") fail("::phones without ::end");
        const items = lines.slice(1, -1).map((line) => {
          const [src, alt, caption] = line.replace(/^- /, "").split("|").map((s) => s.trim());
          if (!src || !alt) fail(`bad phone "${line}"`);
          return { src, alt, caption: caption ?? "" };
        });
        blocks.push({ type: "phones", items });
      } else if (name === "faq") {
        const body: string[] = [];
        let done = false;
        for (i += 1; i < chunks.length && !done; i++) {
          if (chunks[i].trim() === "::end") done = true;
          else body.push(chunks[i].trim());
        }
        i -= 1;
        if (!done) fail("::faq without ::end");
        const items: { q: string; a: string }[] = [];
        for (const part of body) {
          if (part.startsWith("### ")) items.push({ q: part.slice(4).trim(), a: "" });
          else if (!items.length || items.at(-1)!.a) fail(`one question, one paragraph: "${part}"`);
          else items.at(-1)!.a = part.replace(/\n/g, " ");
        }
        if (items.some((f) => !f.a)) fail("a question without an answer");
        blocks.push({ type: "faq", items });
      } else if (WIDGETS.includes(name)) {
        if (lines.length > 1) fail(`leave a blank line after ::${name}`);
        blocks.push({ type: "widget", name, arg: rest.join(" ") });
      } else fail(`unknown directive ::${name}`);
      continue;
    }

    const heading = /^(#{2,3}) (.+)$/.exec(chunk);
    if (heading) {
      const base = slugify(plain(heading[2]));
      let id = base;
      for (let n = 2; ids.has(id); n++) id = `${base}-${n}`;
      ids.add(id);
      blocks.push({ type: heading[1] === "##" ? "h2" : "h3", text: heading[2], id });
      continue;
    }
    if (/^#/.test(chunk)) fail(`heading needs its own block: "${lines[0]}"`);

    if (lines.every((l) => /^\d+\. /.test(l))) {
      blocks.push({ type: "ol", items: lines.map((l) => l.replace(/^\d+\. /, "")) });
    } else if (lines.every((l) => l.startsWith("- "))) {
      blocks.push({ type: "ul", items: lines.map((l) => l.slice(2)) });
    } else if (lines.every((l) => l.startsWith(">"))) {
      const text = lines.map((l) => l.replace(/^> ?/, "")).join("\n");
      blocks.push({ type: "note", paragraphs: text.split(/\n\n/).map((p) => p.replace(/\n/g, " ")) });
    } else if (lines.every((l) => l.startsWith("|"))) {
      if (!/^\|[\s|:-]+\|$/.test(lines[1] ?? "")) fail("table without a header row");
      const [head, , ...rows] = lines;
      const table = { type: "table" as const, head: cells(head), rows: rows.map(cells) };
      if (table.rows.some((r) => r.length !== table.head.length)) fail(`uneven table "${head}"`);
      blocks.push(table);
    } else if (/^(\d+\. |- |>|\|)/m.test(chunk)) {
      fail(`mixed block "${lines[0]}"`);
    } else {
      blocks.push({ type: "p", text: lines.join(" ") });
    }
  }

  const first = blocks.shift();
  if (first?.type !== "p") return fail("the page must open with a paragraph");
  return { meta, lead: first.text, blocks };
}
