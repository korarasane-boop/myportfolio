import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, SITE_URL } from "@/lib/i18n";

const SITE_HOST = new URL(SITE_URL).host;

// Anglais par défaut, sans préfixe : /about est servi par /en/about.
// /en/... est redirigé vers l'URL sans préfixe (une seule URL par page pour le SEO).
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // En production, les autres adresses *.vercel.app (déploiement, branche) renvoient vers l'adresse officielle :
  // une seule URL pour le SEO, et l'anti-spam du formulaire n'accepte que celle-là.
  const host = request.headers.get("host") || "";
  if (process.env.VERCEL_ENV === "production" && host.endsWith(".vercel.app") && host !== SITE_HOST) {
    return NextResponse.redirect(`${SITE_URL}${pathname}${request.nextUrl.search}`, 308);
  }
  const first = pathname.split("/")[1] ?? "";

  if (first === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (hasLocale(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Tout sauf les fichiers internes, l'API et les fichiers statiques (avec extension).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
