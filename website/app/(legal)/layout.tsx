import type { Metadata, Viewport } from "next";
import "../globals.css";
import { BASE_URL } from "@/lib/base";
import { inter } from "@/lib/font";
import { DEFAULT_LOCALE } from "@/lib/i18n";
import { ogImage } from "@/lib/og";

const SHARE_IMAGE = { ...ogImage(DEFAULT_LOCALE, "home"), alt: "Lock Screen Studio" };

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: "Lock Screen Studio", template: "%s | Lock Screen Studio" },
  openGraph: { siteName: "Lock Screen Studio", type: "website", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", images: [SHARE_IMAGE] },
};
export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

/** The legal pages are in English only. */
export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
