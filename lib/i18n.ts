// Langues du site. Ajouter une langue = ajouter son code ici + un fichier messages/<code>.ts
export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);

/** Lien interne : l'anglais n'a pas de préfixe, les autres langues ont /<code>. */
export function href(lang: Locale, path = "/"): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (lang === defaultLocale) return p;
  return p === "/" ? `/${lang}` : `/${lang}${p}`;
}

/** Même page dans une autre langue. */
export function switchLocale(pathname: string, to: Locale): string {
  const parts = pathname.split("/");
  if (hasLocale(parts[1] ?? "")) parts.splice(1, 1);
  const bare = parts.join("/") || "/";
  return href(to, bare);
}

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ladycreaitive.vercel.app").replace(/\/$/, "");
