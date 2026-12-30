import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  /** File name in public/shots/<locale>/, without the size. */
  name: string;
  alt: string;
  /** CSS width the picture is shown at, for the browser to pick a file. */
  sizes: string;
  eager?: boolean;
  className?: string;
};

/** An iPhone screen, in the page's language. The files are cut to size by
 *  scripts/shots.py. */
export default function Shot({ locale, name, alt, sizes, eager = false, className = "" }: Props) {
  const file = (width: number) => `/shots/${locale.id}/${name}-${width}.webp`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={file(640)}
      srcSet={`${file(320)} 320w, ${file(640)} 640w`}
      sizes={sizes}
      width={640}
      height={1391}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={`h-auto w-full border-2 border-white/10 bg-black ${className}`}
    />
  );
}
