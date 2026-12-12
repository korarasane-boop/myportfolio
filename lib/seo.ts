import type { Metadata } from "next";
import { site } from "@/content/site";
import { SITE_URL, href, locales, type Locale } from "./i18n";

/** Métadonnées d'une page : titre, description, canonique, hreflang, Open Graph. */
export function pageMeta(lang: Locale, path: string, title: string, description: string, extra: Partial<Metadata> = {}): Metadata {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = SITE_URL + href(l, path);
  languages["x-default"] = SITE_URL + href("en", path);
  return {
    title,
    description,
    alternates: { canonical: SITE_URL + href(lang, path), languages },
    openGraph: {
      type: "website",
      siteName: site.brand,
      title,
      description,
      url: SITE_URL + href(lang, path),
      locale: lang === "fr" ? "fr_FR" : "en_US",
      alternateLocale: lang === "fr" ? ["en_US"] : ["fr_FR"],
    },
    twitter: { card: "summary_large_image", title, description },
    ...extra,
  };
}

export function personJsonLd(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: site.name,
        alternateName: site.brand,
        jobTitle: lang === "fr" ? "Développeuse web & mobile créative, motion designer IA" : "Creative web & mobile developer, AI motion designer",
        email: `mailto:${site.email}`,
        url: SITE_URL,
        address: { "@type": "PostalAddress", addressLocality: "Cotonou", addressCountry: "BJ" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "École Nationale d’Économie Appliquée et de Management (ENEAM)" },
        knowsLanguage: ["fr", "en", "ddn"],
        sameAs: [site.links.linkedin, site.links.instagram, site.links.github],
      },
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: site.brand, inLanguage: ["en", "fr"], publisher: { "@id": `${SITE_URL}/#person` } },
    ],
  };
}

/** JSON sûr dans une balise <script> (pas de fermeture de balise possible). */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
