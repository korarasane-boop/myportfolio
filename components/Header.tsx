"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { SND } from "@/lib/sound";
import type { Messages } from "@/messages/en";
import { Icon } from "./Icon";
import { LogoFull } from "./Logo";
import { LangSwitch, ThemeToggle } from "./ThemeLang";

function Burger({ open, onClick, label }: { open: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-expanded={open}
      aria-controls="site-menu"
      className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush text-night transition-transform duration-200 hover:scale-105"
    >
      {[0, 1].map((i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute h-0.5 w-[18px] rounded-[1px] bg-night transition-transform duration-[350ms] ease-[cubic-bezier(.22,1,.36,1)]"
          style={{ transform: open ? `rotate(${i ? -45 : 45}deg)` : `translateY(${i ? 4 : -4}px)` }}
        />
      ))}
    </button>
  );
}

function Pill({ lang, t, open, toggle }: { lang: Locale; t: Messages; open: boolean; toggle: () => void }) {
  return (
    <div className="glass-bar mx-auto flex w-full max-w-[1200px] items-center justify-between gap-2 rounded-full py-1.5 pl-3.5 pr-1.5 lg:py-2 lg:pl-[22px] lg:pr-2">
      <Link href={href(lang, "/")} aria-label={t.header.home} className="shrink-0">
        <span className="lg:hidden">
          <LogoFull size={22} />
        </span>
        <span className="hidden lg:inline">
          <LogoFull size={24} />
        </span>
      </Link>
      <div className="flex items-center gap-1.5 lg:gap-2.5">
        <div className="hidden items-center gap-2.5 lg:flex">
          <LangSwitch lang={lang} label={t.header.lang} />
          <ThemeToggle labels={t.header} />
        </div>
        <Link href={href(lang, "/iphone")} className="glass-dark inline-flex items-center gap-1.5 rounded-full px-3 py-2.5 text-[13px] font-medium text-blush50 lg:hidden">
          <Icon name="phone" size={14} />
          {t.header.iphoneMode}
        </Link>
        <Link href={href(lang, "/desktop")} className="glass-dark hidden items-center gap-1.5 rounded-full px-3.5 py-2.5 text-[13px] font-medium text-blush50 lg:inline-flex">
          <Icon name="monitor" size={14} />
          {t.header.desktopMode}
        </Link>
        <Link href={href(lang, "/contact")} className="btn btn-blush btn-sm hidden lg:inline-flex">
          {t.header.contactMe}
        </Link>
        <Burger open={open} onClick={toggle} label={open ? t.header.closeMenu : t.header.openMenu} />
      </div>
    </div>
  );
}

export function Header({ lang, t }: { lang: Locale; t: Messages }) {
  const [open, setOpen] = useState(false); // état demandé
  const [shown, setShown] = useState(false); // menu monté
  const [on, setOn] = useState(false); // animation lancée
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const toggle = useCallback(() => {
    if (open) SND.close();
    else SND.open();
    setOpen(!open);
  }, [open]);

  // ouverture / fermeture animées (burger → ✕, panneau qui descend, liens qui montent un par un)
  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement as HTMLElement;
      document.body.style.overflow = "hidden";
      let r = requestAnimationFrame(() => {
        setShown(true);
        r = requestAnimationFrame(() => (r = requestAnimationFrame(() => setOn(true))));
      });
      return () => cancelAnimationFrame(r);
    }
    document.body.style.overflow = "";
    const r = requestAnimationFrame(() => setOn(false));
    const id = setTimeout(() => setShown(false), 420);
    lastFocus.current?.focus?.();
    return () => {
      clearTimeout(id);
      cancelAnimationFrame(r);
    };
  }, [open]);

  // fermer quand on change de page
  const [path, setPath] = useState(pathname);
  if (path !== pathname) {
    setPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!shown) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a,button");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    const id = setTimeout(() => panelRef.current?.querySelector<HTMLElement>("nav a")?.focus(), 380);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(id);
    };
  }, [shown]);

  const m = t.menu;
  const items: { n: string; label: string; to: string; serif?: boolean; sub?: [string, string][]; file?: boolean }[] = [
    { n: "01", label: m.home, to: "/" },
    { n: "02", label: m.projects, to: "/projects", sub: [[m.shipped, "/projects"], [m.lab, "/lab"]] },
    { n: "03", label: m.about, to: "/about", sub: [[m.certifications, "/certifications"], [m.ai, "/ai-engineer"]] },
    { n: "04", label: m.podcast, to: "/podcast", serif: true },
    { n: "05", label: m.contact, to: "/contact" },
    { n: "06", label: m.cv, to: site.cv[lang], file: true },
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-[var(--px)] pt-3 lg:pt-5">
        <Pill lang={lang} t={t} open={open} toggle={toggle} />
      </header>

      {shown && (
        <div
          id="site-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 overflow-y-auto bg-night px-[var(--px)] pb-6 pt-3 transition-opacity duration-300 lg:pt-5"
          style={{ opacity: on ? 1 : 0, background: "linear-gradient(180deg,var(--night),var(--cocoa))" }}
        >
          <span className="halo halo-a" aria-hidden="true" />
          <span className="halo halo-b" aria-hidden="true" />
          <div className="relative">
            <Pill lang={lang} t={t} open={on} toggle={toggle} />
            <div
              className="glass-dark mx-auto mt-3.5 w-full max-w-[1200px] overflow-hidden rounded-[28px] px-5 shadow-[0_30px_60px_rgb(0_0_0/0.3)] lg:mt-5 lg:px-7"
              style={{
                clipPath: on ? "inset(0 0 0 0 round 28px)" : "inset(0 0 96% 0 round 28px)",
                transition: "clip-path .55s cubic-bezier(.22,1,.36,1)",
              }}
            >
              <nav aria-label="Menu" className="py-2.5 lg:py-5">
                {items.map((it, i) => (
                  <div
                    key={it.n}
                    className="flex flex-col gap-2 border-b border-blush/12 py-3 lg:py-3.5"
                    style={{
                      transform: on ? "none" : "translateY(40px)",
                      opacity: on ? 1 : 0,
                      transition: `transform .5s cubic-bezier(.22,1,.36,1) ${0.18 + i * 0.06}s, opacity .4s ${0.18 + i * 0.06}s`,
                    }}
                  >
                    <div className="flex items-end gap-3.5 lg:gap-5">
                      <span className="text-[11px] text-mutedDark lg:text-[13px]">{it.n}</span>
                      {it.file ? (
                        <a href={it.to} target="_blank" rel="noopener noreferrer" className="text-[30px] font-bold leading-none tracking-[-0.02em] text-blush50 transition-colors hover:text-blush lg:text-[46px]">
                          {it.label}
                        </a>
                      ) : (
                        <Link
                          href={href(lang, it.to)}
                          onClick={() => setOpen(false)}
                          className={`leading-none text-blush50 transition-colors hover:text-blush ${
                            it.serif ? "font-serif text-[32px] italic lg:text-[50px]" : "text-[30px] font-bold tracking-[-0.02em] lg:text-[46px]"
                          }`}
                        >
                          {it.label}
                        </Link>
                      )}
                    </div>
                    {it.sub && (
                      <div className="dk flex gap-2 pl-7 lg:pl-9">
                        {it.sub.map(([l, to]) => (
                          <Link key={to} href={href(lang, to)} onClick={() => setOpen(false)} className="chip chip-off">
                            {l}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
              <div
                className="flex items-center justify-between pb-1.5 pt-4 lg:pb-5 lg:pt-[18px]"
                style={{ opacity: on ? 1 : 0, transition: `opacity .4s ${0.18 + 6 * 0.06}s` }}
              >
                <LangSwitch lang={lang} label={t.header.lang} big />
                <div className="lg:hidden">
                  <ThemeToggle labels={t.header} />
                </div>
                <div className="hidden gap-5 text-[13px] text-mutedDark lg:flex">
                  <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-blush50">GitHub</a>
                  <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blush50">LinkedIn</a>
                  <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-blush50">Instagram</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
