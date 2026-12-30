import { AppleIcon } from "@/components/Icons";
import { getUi } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { appStoreUrl } from "@/lib/links";

export default function Callout({ locale, source }: { locale: Locale; source: string }) {
  const { article, download } = getUi(locale);
  return (
    <aside className="mt-20 rounded-3xl bg-indigo-500/10 p-7 sm:p-8">
      <div className="flex items-start gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/app-icon-112.webp" alt="" width={56} height={56} loading="lazy" className="hidden shrink-0 rounded-2xl sm:block" />
        <div>
          <p className="text-lg font-semibold text-white">{article.calloutTitle}</p>
          <p className="mt-2 leading-relaxed text-white/65">{article.calloutText}</p>
          <a
            href={appStoreUrl(locale, source)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
          >
            <AppleIcon size={16} />
            {download}
          </a>
        </div>
      </div>
    </aside>
  );
}
