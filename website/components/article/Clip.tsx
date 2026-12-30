import { getUi } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

/** The setup clip: silent, looping only when the reader starts it. */
export default function Clip({ locale }: { locale: Locale }) {
  const { clip } = getUi(locale);
  return (
    <figure className="mt-10">
      <video
        controls
        muted
        playsInline
        preload="none"
        width={720}
        height={1564}
        poster="/clips/automation.webp"
        aria-label={clip.label}
        className="mx-auto h-auto w-[260px] rounded-[2.4rem] border-2 border-white/12"
      >
        <source src="/clips/automation.mp4" type="video/mp4" />
      </video>
      <figcaption className="mt-3 text-center text-sm text-white/55">{clip.label}</figcaption>
    </figure>
  );
}
