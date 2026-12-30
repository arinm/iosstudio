import type { Viewport } from "next";
import "../globals.css";
import { inter } from "@/lib/font";
import { localeOfPath } from "@/lib/i18n";

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

type Props = { children: React.ReactNode; params: Promise<{ path?: string[] }> };

export default async function Layout({ children, params }: Props) {
  const locale = localeOfPath((await params).path);
  return (
    <html lang={locale.htmlLang} className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
