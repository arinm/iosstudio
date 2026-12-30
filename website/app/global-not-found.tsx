import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Brand } from "@/components/Icons";
import { getUi } from "@/lib/content";
import { inter } from "@/lib/font";
import { DEFAULT_LOCALE } from "@/lib/i18n";

export const metadata: Metadata = { title: "Page not found | Lock Screen Studio", robots: { index: false } };

export default function NotFound() {
  const { notFound } = getUi(DEFAULT_LOCALE);
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
          <Brand />
          <h1 className="mt-10 text-3xl font-bold tracking-tight sm:text-4xl">{notFound.title}</h1>
          <p className="mt-4 text-lg text-white/65">{notFound.text}</p>
          <Link href="/" className="mt-8 rounded-full bg-indigo-600 px-7 py-4 font-semibold text-white hover:bg-indigo-500">
            {notFound.home}
          </Link>
        </main>
      </body>
    </html>
  );
}
