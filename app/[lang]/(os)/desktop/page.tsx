import { notFound } from "next/navigation";
import { DesktopOS } from "@/components/os/DesktopOS";
import { hasLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/desktop">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang);
  return pageMeta(lang, "/desktop", t.meta.desktop, t.meta.siteDescription);
}

export default async function DesktopMode({ params }: PageProps<"/[lang]/desktop">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <DesktopOS lang={lang} t={getMessages(lang)} />;
}
