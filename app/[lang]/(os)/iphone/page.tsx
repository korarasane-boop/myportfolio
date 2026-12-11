import { notFound } from "next/navigation";
import { PhoneOS } from "@/components/os/PhoneOS";
import { hasLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/iphone">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang);
  return pageMeta(lang, "/iphone", t.meta.iphone, t.meta.siteDescription);
}

export default async function IphoneMode({ params }: PageProps<"/[lang]/iphone">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <PhoneOS lang={lang} t={getMessages(lang)} />;
}
