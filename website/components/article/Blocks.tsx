import { Fragment } from "react";
import Clip from "@/components/article/Clip";
import MakerSection from "@/components/article/MakerSection";
import Rich from "@/components/article/Rich";
import Sizes from "@/components/article/Sizes";
import { MonthLinks, WallpaperGallery } from "@/components/article/Wallpapers";
import Shot from "@/components/Shot";
import TemplateGrid from "@/components/TemplateGrid";
import type { Locale } from "@/lib/i18n";
import { plain, type Block } from "@/lib/markdown";

export default function Blocks({ locale, blocks }: { locale: Locale; blocks: Block[] }) {
  return blocks.map((block, i) => <Fragment key={i}>{render(locale, block)}</Fragment>);
}

function render(locale: Locale, block: Block) {
  const rich = (text: string) => <Rich locale={locale} text={text} />;
  switch (block.type) {
    case "h2":
      return <h2 id={block.id}>{rich(block.text)}</h2>;
    case "h3":
      return <h3 id={block.id}>{rich(block.text)}</h3>;
    case "p":
      return <p>{rich(block.text)}</p>;
    case "ol":
    case "ul": {
      const List = block.type;
      return (
        <List>
          {block.items.map((item) => (
            <li key={item}>{rich(item)}</li>
          ))}
        </List>
      );
    }
    case "note":
      return (
        <div className="note">
          {block.paragraphs.map((p) => (
            <p key={p}>{rich(p)}</p>
          ))}
        </div>
      );
    case "table":
      return (
        <div className="table" tabIndex={0} role="region" aria-label={plain(block.head.join(", "))}>
          <table>
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col">
                    {rich(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (i ? <td key={i}>{rich(cell)}</td> : <th key={i} scope="row">{rich(cell)}</th>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "phones":
      return (
        <div className="phones">
          {block.items.map((phone) => (
            <figure key={phone.src}>
              <Shot locale={locale} name={phone.src} alt={phone.alt} sizes="220px" className="rounded-[2.1rem]" />
              {phone.caption && <figcaption>{phone.caption}</figcaption>}
            </figure>
          ))}
        </div>
      );
    case "faq":
      return block.items.map((item) => (
        <div key={item.q}>
          <h3>{item.q}</h3>
          <p>{rich(item.a)}</p>
        </div>
      ));
    case "widget":
      return widget(locale, block.name, block.arg);
  }
}

function widget(locale: Locale, name: string, arg: string) {
  switch (name) {
    case "wallpapers":
      return <WallpaperGallery locale={locale} />;
    case "months":
      return <MonthLinks locale={locale} />;
    case "maker":
      return <MakerSection locale={locale} />;
    case "templates":
      return (
        <div className="wide mt-10">
          <TemplateGrid locale={locale} free={arg === "free"} heading="h3" />
        </div>
      );
    case "sizes":
      return <Sizes locale={locale} />;
    case "clip":
      return <Clip locale={locale} />;
  }
  throw new Error(`no component for ::${name}`);
}
