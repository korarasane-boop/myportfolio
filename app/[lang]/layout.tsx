import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { THEME_SCRIPT } from "@/components/ThemeLang";
import { inter, instrument, jetbrains, montserrat } from "@/lib/fonts";
import { SITE_URL, hasLocale, locales } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { jsonLd, pageMeta, personJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang);
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: "LadyCreAItive",
    authors: [{ name: "Rasane KORA", url: SITE_URL }],
    creator: "Rasane KORA",
    keywords: ["Rasane KORA", "LadyCreAItive", "creative web developer", "mobile developer", "AI motion designer", "Cotonou", "Benin", "portfolio", "Flutter", "Next.js"],
    ...pageMeta(lang, "/", t.meta.siteTitle, t.meta.siteDescription),
    title: { default: t.meta.siteTitle, template: "%s" },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  };
}

export const viewport: Viewport = {
  themeColor: "#140D0E",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} data-theme="light" suppressHydrationWarning className={`${inter.variable} ${instrument.variable} ${jetbrains.variable} ${montserrat.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(personJsonLd(lang)) }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
