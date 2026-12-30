"use client";

import { useSyncExternalStore } from "react";
import { localeForLanguage, type LocaleId } from "@/lib/i18n";

const KEY = "language-suggestion-closed";
const listeners = new Set<() => void>();

type Option = { id: LocaleId; href: string; lang: string; text: string; action: string; dismiss: string };

/** One quiet line for a visitor whose browser prefers another language the
 *  page exists in. Never a redirect: search engines and people who followed a
 *  link both get the page they asked for. */
export default function SuggestLanguage({ current, options }: { current: LocaleId; options: Option[] }) {
  const wanted = useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => preferred(current),
    () => undefined,
  );
  const option = options.find((o) => o.id === wanted);
  if (!option) return null;

  return (
    <aside
      lang={option.lang}
      className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-xl items-center gap-3 rounded-2xl border border-white/12 bg-neutral-900/95 py-2.5 pr-2 pl-5 text-sm text-white/80 shadow-2xl backdrop-blur-xl"
    >
      <p className="flex-1">{option.text}</p>
      <a href={option.href} hrefLang={option.lang} className="rounded-full bg-indigo-600 px-4 py-2.5 font-semibold whitespace-nowrap text-white hover:bg-indigo-500">
        {option.action}
      </a>
      <button
        type="button"
        aria-label={option.dismiss}
        className="flex h-11 w-9 items-center justify-center text-white/50 hover:text-white"
        onClick={() => {
          try {
            localStorage.setItem(KEY, "1");
          } catch {}
          closed = true;
          listeners.forEach((notify) => notify());
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </aside>
  );
}

let closed = false;

/** The first browser language the site speaks, unless it is this one. */
function preferred(current: LocaleId): LocaleId | undefined {
  try {
    if (closed || localStorage.getItem(KEY)) return undefined;
  } catch {}
  for (const tag of navigator.languages ?? [navigator.language]) {
    const locale = localeForLanguage(tag);
    if (!locale) continue;
    // Either Spanish page serves a Spanish speaker who chose it.
    if (locale.id === current || (locale.id.startsWith("es") && current.startsWith("es"))) return undefined;
    return locale.id;
  }
  return undefined;
}
