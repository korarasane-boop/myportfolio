import { notFound } from "next/navigation";
import { LegalPage } from "@/components/LegalPage";
import { hasLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(lang, "/privacy", getMessages(lang).meta.privacy, "How LadyCreAItive handles your data: cookie-free analytics, contact messages deleted after 12 months.");
}

export default async function Privacy({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const fr = lang === "fr";
  return (
    <LegalPage
      title={fr ? "*Confidentialité*" : "*Privacy*"}
      blocks={fr ? [
        ["Statistiques", "Le site utilise Vercel Web Analytics, sans cookie et sans donnée personnelle. Aucune donnée n’est revendue."],
        ["Formulaire de contact", "Ton nom, ton e-mail, le sujet et ton message servent uniquement à te répondre. Ils sont conservés 12 mois maximum, puis supprimés automatiquement. Ton adresse IP n’est jamais stockée en clair (empreinte chiffrée, pour limiter le spam)."],
        ["Tes droits", "Tu peux demander l’accès, la correction ou la suppression de tes données en écrivant à rasanedev@gmail.com."],
      ] : [
        ["Analytics", "The site uses Vercel Web Analytics: no cookies and no personal data. No data is ever sold."],
        ["Contact form", "Your name, email, subject and message are only used to reply to you. They are kept for 12 months at most, then deleted automatically. Your IP address is never stored in clear (a hashed fingerprint limits spam)."],
        ["Your rights", "You can ask to access, correct or delete your data by writing to rasanedev@gmail.com."],
      ]}
    />
  );
}
