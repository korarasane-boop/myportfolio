import { Footer } from "@/components/Layout";
import { Header } from "@/components/Header";
import { hasLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { notFound } from "next/navigation";

export default async function SiteLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getMessages(lang);
  return (
    <>
      <a href="#main" className="skip">
        {t.header.skip}
      </a>
      <Header lang={lang} t={t} />
      <main id="main">{children}</main>
      <Footer lang={lang} t={t} />
    </>
  );
}
