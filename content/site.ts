// Données du site. Tout ce qui est entre {{ }} n'est pas encore fourni : affiché tel quel,
// à remplacer uniquement à sa place quand Rasane le donne (ou depuis le Studio).
import type { Locale } from "@/lib/i18n";

type L = Record<Locale, string>;
const t = (en: string, fr?: string): L => ({ en, fr: fr ?? en });

export const site = {
  name: "Rasane KORA",
  brand: "LadyCreAItive",
  email: "rasanedev@gmail.com",
  city: t("Cotonou, Benin", "Cotonou, Bénin"),
  links: {
    github: "https://github.com/korarasane-boop",
    linkedin: "https://www.linkedin.com/in/rasane-kora-mohamed-4b27902b7/",
    instagram: "https://www.instagram.com/rasane_k/",
    podcast: "/podcast",
  },
  cv: { en: "/cv/CV-Rasane-KORA-EN.pdf", fr: "/cv/CV-Rasane-KORA-FR.pdf" } as L,
  timeZone: "Africa/Porto-Novo",
};

// ---------------------------------------------------------------- Projets (Shipped)
export type Project = {
  slug: string;
  shot: number; // palette de la capture provisoire
  title: string;
  kind: L;
  year: number;
  team: boolean;
  tools: string[];
  summary: string;
  category: string; // filtre
  url: string;
};
const KINDS = ["{{Web app}}", "{{Mobile app}}", "{{Website}}", "{{Dashboard}}", "{{Landing page}}", "{{App}}"];
const TOOLS = [
  ["Next.js", "Supabase", "Figma"],
  ["Flutter", "Firebase", "Figma"],
  ["React", "Tailwind", "Framer"],
  ["Next.js", "Stripe", "Vercel"],
  ["Figma", "After Effects", "Runway"],
  ["React Native", "Node.js"],
];
const CATS = ["Web", "Mobile", "Web", "Web", "AI motion", "Mobile"];
const SHOTS = [0, 1, 2, 3, 4, 5];
export const projects: Project[] = Array.from({ length: 6 }, (_, i) => ({
  slug: `projet-${i + 1}`,
  shot: SHOTS[i],
  title: `{{Titre projet ${i + 1}}}`,
  kind: t(KINDS[i]),
  year: 2026,
  team: i % 2 === 1,
  tools: TOOLS[i],
  summary: "{{Problème résolu et résultat, en une phrase.}}",
  category: CATS[i],
  url: `{{projet-${i + 1}.com}}`,
}));

// ---------------------------------------------------------------- The lab
export const labItems = Array.from({ length: 9 }, (_, k) => ({
  title: `{{Création ${k + 1}}}`,
  type: ["AI motion", "Visual", "Experiment"][k % 3],
  video: k % 3 === 0,
  pal: [
    ["terra", "champagne"],
    ["night", "rose"],
    ["blush", "terraDeep"],
    ["cocoa", "blush200"],
    ["rose", "night"],
    ["champagne", "terra"],
    ["terraDeep", "blush"],
    ["blush200", "cocoa"],
    ["night", "terra"],
  ][k],
}));

// ---------------------------------------------------------------- Certifications
export type Cert = { title: L; org: L; date: L; id: string; cat: "AI" | "Python" | "Languages"; file: string };
export const certs: Cert[] = [
  { title: t("Working with the OpenAI API"), org: t("DataCamp"), date: t("Oct 2026", "oct. 2026"), id: "ID 50167349", cat: "AI", file: "/certifications/datacamp-working-with-openai-api.pdf" },
  { title: t("Python Toolbox"), org: t("DataCamp"), date: t("Oct 2026", "oct. 2026"), id: "ID 49838632", cat: "Python", file: "/certifications/datacamp-python-toolbox.pdf" },
  { title: t("Intermediate Python for Developers"), org: t("DataCamp"), date: t("Sep 2026", "sept. 2026"), id: "ID 49744184", cat: "Python", file: "/certifications/datacamp-intermediate-python-developers.pdf" },
  { title: t("Introduction to Python for Developers"), org: t("DataCamp"), date: t("Sep 2026", "sept. 2026"), id: "ID 49718383", cat: "Python", file: "/certifications/datacamp-intro-python-developers.pdf" },
  { title: t("English, level B2 (CEFR)", "Anglais, niveau B2 (CECRL)"), org: t("CEBELAE · University of Abomey-Calavi", "CEBELAE · Université d’Abomey-Calavi"), date: t("Sep 2026", "sept. 2026"), id: "Reg. 12588524", cat: "Languages", file: "/certifications/cebelae-english-b2.pdf" },
];
export const B2_CERT = certs[4].file;

// ---------------------------------------------------------------- About
export const journey = [
  {
    date: t("Jun 2026 — today", "juin 2026 — aujourd’hui"),
    title: t("Intern · CASHLESS", "Stagiaire · CASHLESS"),
    text: t(
      "Professional internship, Cotonou. I test the AI features of the company’s products (including Cashless AI), built a showcase website, test the CashlessFlo app, and created a motion video and a visual for CASHLESS.",
      "Stage professionnel, Cotonou. Je teste les fonctionnalités d’IA des produits de l’entreprise (dont Cashless AI), j’ai créé un site vitrine, je teste l’app CashlessFlo, et j’ai réalisé une vidéo motion et un visuel pour CASHLESS.",
    ),
  },
  {
    date: t("2023 — 2026"),
    title: t("Bachelor’s in Management Computing · ENEAM", "Licence en Informatique de Gestion · ENEAM"),
    text: t("Analysis & Programming. Graduated August 2026, with honours.", "Analyse & Programmation. Diplômée en août 2026, mention Bien."),
  },
  {
    date: t("Mar — Jun 2026", "mars — juin 2026"),
    title: t("Academic intern · CASHLESS", "Stagiaire académique · CASHLESS"),
    text: t(
      "KYC compliance follow-up, and my bachelor’s thesis TruEats (pair project): a trusted review app for restaurants and cafés in Benin. I designed its Flutter screens and logo.",
      "Suivi de conformité KYC, et mon mémoire de licence TruEats (en binôme) : une app d’avis fiables pour les restaurants et cafés du Bénin. J’ai conçu ses écrans Flutter et son logo.",
    ),
  },
  {
    date: t("2023"),
    title: t("Baccalauréat, série D · LMJF/GMK"),
    text: t("Lycée Militaire de Jeunes Filles Général Mathieu Kérékou, with honours.", "Lycée Militaire de Jeunes Filles Général Mathieu Kérékou, mention Bien."),
  },
];
export const skills = ["Figma", "GitHub", "UML modelling", "SQL", "Python", "Flutter", "HTML", "CSS"];
export const engagement = [
  { date: "2024 — 2025", title: t("Women’s affairs secretary", "Secrétaire aux affaires féminines"), org: t("ACEEMUB · BUS-ENEAM office", "ACEEMUB · bureau BUS-ENEAM") },
  { date: "2021 — 2022", title: t("Head of the Muslim community", "Responsable de la communauté musulmane"), org: t("LMJF/GMK · première") },
  { date: "2020 — 2021", title: t("Minister of protection & non-violence", "Ministre de la protection et de la non-violence"), org: t("School government · LMJF/GMK · seconde", "Gouvernement scolaire · LMJF/GMK · seconde") },
];
export const languages = [
  { name: t("French", "Français"), level: t("Fluent", "Courant"), n: 5 },
  { name: t("Dendi"), level: t("Native", "Langue maternelle"), n: 5 },
  { name: t("English", "Anglais"), level: t("Intermediate · B2", "Intermédiaire · B2"), n: 3, cert: true },
];

// ---------------------------------------------------------------- Podcast
export const favorites = Array.from({ length: 4 }, (_, i) => ({
  name: `{{Podcast ou chaîne ${i + 1}}}`,
  url: "#",
  pal: [["night", "terra"], ["terra", "champagne"], ["champagne", "rose"], ["rose", "night"]][i],
}));
export const podcastPlatforms = [
  { name: "Spotify ↗", url: "#" },
  { name: "Apple Podcasts ↗", url: "#" },
  { name: "YouTube ↗", url: "#" },
];
