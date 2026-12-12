import { notFound } from "next/navigation";
import { LegalPage } from "@/components/LegalPage";
import { hasLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/legal">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(lang, "/legal", getMessages(lang).meta.legal, "LadyCreAItive — Rasane KORA, Cotonou, Benin.");
}

export default async function Legal({ params }: PageProps<"/[lang]/legal">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  return (
    <LegalPage
      title={fr ? "Mentions *légales*" : "Legal *notice*"}
      blocks={[
        [fr ? "Éditrice" : "Publisher", "Rasane KORA — LadyCreAItive\nCotonou, Bénin\nrasanedev@gmail.com"],
        [fr ? "Hébergement" : "Hosting", "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA — vercel.com"],
        [fr ? "Propriété intellectuelle" : "Intellectual property", fr ? "Les textes, visuels, vidéos et le logo LadyCreAItive appartiennent à Rasane KORA, sauf mention contraire. Toute reproduction demande son accord." : "Texts, visuals, videos and the LadyCreAItive logo belong to Rasane KORA unless stated otherwise. Any reproduction requires her consent."],
      ]}
    />
  );
}
