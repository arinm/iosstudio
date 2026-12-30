#!/usr/bin/env node
/** Compares every language in `content/` with the English one:
 *  same files, same shape, same links, same placeholders.
 *
 *    npm run check:content            # every language that has a folder
 *    npm run check:content -- ja ko   # only these
 *
 *  Errors stop with code 1; warnings are things to look at. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LOCALES } from "../lib/i18n.ts";
import { parse } from "../lib/markdown.ts";
import { PAGES } from "../lib/pages.ts";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "content");
const META = ["title", "description", "label", "slug", "updated"];
const BASE = "en";

const read = (id, file) => {
  const full = path.join(ROOT, id, file);
  return fs.existsSync(full) ? fs.readFileSync(full, "utf8") : undefined;
};
const sorted = (list) => [...list].sort().join(" ");
const links = (text) => sorted([...text.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]));
const placeholders = (text) => sorted(new Set([...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1])));
/** Width in Latin letters: Japanese, Korean and Chinese signs take two. */
const width = (text) =>
  [...text].reduce((n, c) => n + (/[\u1100-\u11ff\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\uff00-\uff60]/.test(c) ? 2 : 1), 0);

let errors = 0;
let warnings = 0;
const error = (where, message) => (errors++, console.log(`  ERROR   ${where}: ${message}`));
const warn = (where, message) => (warnings++, console.log(`  warning ${where}: ${message}`));

function checkText(where, text) {
  if ((text.match(/\*\*/g) ?? []).length % 2) error(where, `unclosed ** in "${text.slice(0, 60)}"`);
  if (/\*\*[^*]*\]\([^*]*\*\*/.test(text)) error(where, `link inside bold in "${text.slice(0, 60)}"`);
  if (/[—]|--/.test(text)) warn(where, `dash in "${text.slice(0, 60)}"`);
  if (/ {2}|\s[,.;:!?](\s|$)|[、。]\s|\s[、。]/.test(text)) warn(where, `spacing in "${text.slice(0, 60)}"`);
}

function compareJson(where, a, b, texts) {
  if (Array.isArray(a) !== Array.isArray(b) || typeof a !== typeof b) return error(where, "different kind of value");
  if (Array.isArray(a)) {
    if (a.length !== b.length) return error(where, `${b.length} items, English has ${a.length}`);
    return a.forEach((v, i) => compareJson(`${where}[${i}]`, v, b[i], texts));
  }
  if (a && typeof a === "object") {
    for (const key of Object.keys(a)) if (!(key in b)) error(`${where}.${key}`, "missing");
    for (const key of Object.keys(b)) if (!(key in a)) error(`${where}.${key}`, "not in English");
    return Object.keys(a).forEach((key) => key in b && compareJson(`${where}.${key}`, a[key], b[key], texts));
  }
  if (typeof b !== "string") return;
  if (!b.trim()) return error(where, "empty");
  if (placeholders(a) !== placeholders(b)) {
    const say = placeholders(b).length < placeholders(a).length ? warn : error;
    say(where, `placeholders {${placeholders(b)}}, English has {${placeholders(a)}}`);
  }
  if (links(a) !== links(b)) error(where, `links to ${links(b)}, English to ${links(a)}`);
  checkText(where, b);
  if (texts !== null && a === b && /[a-z]{3}.* .*[a-z]{3}/i.test(a)) warn(where, `same as English: "${a}"`);
  texts?.push(b);
}

const describe = (block) => {
  switch (block.type) {
    case "ol":
    case "ul":
      return `${block.type} of ${block.items.length}`;
    case "table":
      return `table ${block.head.length}×${block.rows.length}`;
    case "phones":
      return `phones ${block.items.map((p) => p.src).join(",")}`;
    case "faq":
      return `faq of ${block.items.length}`;
    case "widget":
      return `::${block.name} ${block.arg}`.trim();
    default:
      return block.type;
  }
};

const textsOf = (doc) => [
  doc.lead,
  ...doc.blocks.flatMap((b) => {
    switch (b.type) {
      case "ol":
      case "ul":
        return b.items;
      case "note":
        return b.paragraphs;
      case "table":
        return [...b.head, ...b.rows.flat()];
      case "phones":
        return b.items.flatMap((p) => [p.alt, p.caption]).filter(Boolean);
      case "faq":
        return b.items.flatMap((f) => [f.q, f.a]);
      case "widget":
        return [];
      default:
        return [b.text];
    }
  }),
];

function comparePage(id, file, texts, slugs) {
  const where = `${id}/${file}`;
  const source = read(id, file);
  if (source === undefined) return error(where, "missing");
  let doc;
  try {
    doc = parse(source, where);
  } catch (e) {
    return error(where, e.message);
  }
  const base = parse(read(BASE, file), file);
  for (const key of META) if (!doc.meta[key]) error(where, `no ${key}`);
  for (const key of Object.keys(doc.meta)) if (![...META, "h1"].includes(key)) error(where, `unknown "${key}"`);
  const { title = "", description = "", slug = "" } = doc.meta;
  if (!/^[a-z0-9]+([-/][a-z0-9]+)*$/.test(slug)) error(where, `slug "${slug}": small letters, digits and - only`);
  if (slugs.has(slug)) error(where, `slug "${slug}" is taken by ${slugs.get(slug)}`);
  slugs.set(slug, file);
  if (width(title) > 65) warn(where, `title is ${width(title)} wide (65)`);
  if (width(description) > 165) warn(where, `description is ${width(description)} wide (165)`);
  if (doc.meta.updated !== base.meta.updated) error(where, "another date than English");

  const [mine, theirs] = [doc.blocks.map(describe), base.blocks.map(describe)];
  for (let i = 0; i < Math.max(mine.length, theirs.length); i++) {
    if (mine[i] !== theirs[i]) {
      error(where, `block ${i + 2} is "${mine[i] ?? "nothing"}", English has "${theirs[i] ?? "nothing"}"`);
      break;
    }
  }
  if (links(source) !== links(read(BASE, file))) {
    error(where, `links to ${links(source)}\n          English to ${links(read(BASE, file))}`);
  }
  const all = textsOf(doc);
  const english = new Set(textsOf(base));
  for (const text of all) {
    checkText(where, text);
    if (texts !== null && english.has(text) && /[a-z]{3}.* .*[a-z]{3}/i.test(text)) warn(where, `same as English: "${text.slice(0, 60)}"`);
  }
  texts?.push(title, description, ...all);
}

const asked = process.argv.slice(2);
const present = LOCALES.map((l) => l.id).filter((id) => fs.existsSync(path.join(ROOT, id)));
const written = new Map();
for (const id of present) {
  const texts = [];
  written.set(id, texts);
  const show = id !== BASE && (!asked.length || asked.includes(id));
  if (id !== BASE && !show) continue;
  console.log(id);
  for (const file of ["ui.json", "home.json"]) {
    const text = read(id, file);
    if (text === undefined) error(`${id}/${file}`, "missing");
    else {
      try {
        compareJson(`${id}/${file.replace(".json", "")}`, JSON.parse(read(BASE, file)), JSON.parse(text), id === BASE ? null : texts);
      } catch (e) {
        error(`${id}/${file}`, e.message);
      }
    }
  }
  const slugs = new Map();
  for (const page of PAGES) comparePage(id, `pages/${page.id}.md`, id === BASE ? null : texts, slugs);
}

// Two versions of one language must not be copies: search engines fold them.
const [latin, spain] = [written.get("es"), written.get("es-es")];
if (latin?.length && spain?.length) {
  const long = spain.filter((t) => t.length > 60);
  const same = new Set(latin);
  const share = Math.round((100 * long.filter((t) => same.has(t)).length) / long.length);
  console.log(`es-es: ${share}% of the longer texts are word for word those of es`);
}
console.log(`${errors} errors, ${warnings} warnings`);
process.exit(errors ? 1 : 0);
