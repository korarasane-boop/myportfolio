import type { MetadataRoute } from "next";
import { projects } from "@/content/site";
import { SITE_URL, href, locales } from "@/lib/i18n";

const PAGES = ["/", "/projects", "/lab", "/about", "/ai-engineer", "/certifications", "/podcast", "/contact", "/iphone", "/desktop", "/legal", "/privacy", ...projects.map((p) => `/projects/${p.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PAGES.map((p) => ({
    url: SITE_URL + href("en", p),
    lastModified: now,
    changeFrequency: p === "/" ? "weekly" : "monthly",
    priority: p === "/" ? 1 : p.startsWith("/projects") ? 0.8 : 0.6,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, SITE_URL + href(l, p)])) },
  }));
}
