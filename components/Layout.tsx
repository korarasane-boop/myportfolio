import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import type { Messages } from "@/messages/en";
import { LogoFull } from "./Logo";
import { Halo } from "./ui";

/** Haut de page sombre (dégradé nuit → cacao + halos), le même en mode clair et sombre. */
export function Top({ children, className = "", center }: { children: ReactNode; className?: string; center?: boolean }) {
  return (
    <section className={`top dk ${className}`}>
      <Halo />
      <div className={`relative mx-auto flex w-full max-w-[1200px] flex-col gap-5 pt-[88px] lg:pt-[120px] ${center ? "items-center text-center" : ""}`}>{children}</div>
    </section>
  );
}

export function Footer({ lang, t }: { lang: Locale; t: Messages }) {
  const so: [string, string][] = [
    ["GitHub", site.links.github],
    ["LinkedIn", site.links.linkedin],
    ["Instagram", site.links.instagram],
  ];
  return (
    <footer className="dk bg-night px-[var(--px)] pb-10 pt-12 lg:pb-14 lg:pt-[72px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 lg:gap-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <Link href={href(lang, "/")} aria-label={t.header.home}>
            <span className="lg:hidden">
              <LogoFull size={28} />
            </span>
            <span className="hidden lg:inline">
              <LogoFull size={36} />
            </span>
          </Link>
          <ul className="flex flex-wrap gap-[22px] text-sm font-medium text-blush50">
            {so.map(([l, u]) => (
              <li key={l}>
                <a href={u} target="_blank" rel="noopener noreferrer" className="hover:text-blush">
                  {l}
                </a>
              </li>
            ))}
            <li>
              <Link href={href(lang, "/podcast")} className="hover:text-blush">
                Podcast
              </Link>
            </li>
          </ul>
        </div>
        <hr className="border-blush/12" />
        <div className="flex flex-col justify-between gap-2 text-[13px] text-mutedDark lg:flex-row">
          <p>{t.footer.rights}</p>
          <p>
            <Link href={href(lang, "/legal")} className="hover:text-blush50">
              {t.footer.legal}
            </Link>
            {" · "}
            <Link href={href(lang, "/privacy")} className="hover:text-blush50">
              {t.footer.privacy}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Section claire standard (fond crème en mode clair, nuit en mode sombre). */
export function Section({ children, alt, className = "", inner = "" }: { children: ReactNode; alt?: boolean; className?: string; inner?: string }) {
  return (
    <section className={`sec ${alt ? "bg-bg2" : "bg-bg"} ${className}`}>
      <div className={`relative mx-auto flex w-full max-w-[1200px] flex-col gap-6 lg:gap-8 ${inner}`}>{children}</div>
    </section>
  );
}
