"use client";
// Desktop mode : barre de menus, widgets, icônes du bureau, fenêtres (déplacer / réduire / fermer), dock.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { projects } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { SND } from "@/lib/sound";
import type { Messages } from "@/messages/en";
import { FakeSite } from "../FakeSite";
import { Icon } from "../Icon";
import { Mark, Wordmark } from "../Logo";
import { SoloTeam } from "../ui";
import { APPS, AppContent, AppIcon, ORDER, type AppKey } from "./apps";
import { fmt, useNow } from "./clock";
import { Wall } from "./Wall";

type Win = { k: AppKey; x: number; y: number; min: boolean };

export function DesktopOS({ lang, t }: { lang: Locale; t: Messages }) {
  const o = t.os;
  const router = useRouter();
  const now = useNow();
  const [wins, setWins] = useState<Win[]>([{ k: "Projects", x: 300, y: 64, min: false }]);
  const drag = useRef<{ k: AppKey; dx: number; dy: number } | null>(null);
  const top = wins.filter((w) => !w.min).at(-1);

  const open = (k: AppKey) => {
    SND.tick();
    setWins((ws) => {
      const ex = ws.find((w) => w.k === k);
      const rest = ws.filter((w) => w.k !== k);
      return [...rest, ex ? { ...ex, min: false } : { k, x: 300 + (ws.length % 4) * 28, y: 64 + (ws.length % 4) * 24, min: false }];
    });
  };
  const close = (k: AppKey) => setWins((ws) => ws.filter((w) => w.k !== k));
  const minimize = (k: AppKey) => setWins((ws) => ws.map((w) => (w.k === k ? { ...w, min: true } : w)));
  const exit = () => router.push(href(lang, "/"));

  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    setWins((ws) => ws.map((w) => (w.k === d.k ? { ...w, x: Math.max(0, e.clientX - d.dx), y: Math.max(30, e.clientY - d.dy) } : w)));
  };

  return (
    <div data-theme="light" className="relative h-[100dvh] min-h-[640px] w-full overflow-hidden text-ink" onPointerMove={onMove} onPointerUp={() => (drag.current = null)}>
      <Wall />
      {/* Barre de menus */}
      <div className="absolute inset-x-0 top-0 z-30 flex h-[30px] items-center gap-[22px] bg-white/55 px-5 text-[13px] backdrop-blur-[30px]">
        <Link href={href(lang, "/")} className="flex items-center gap-1.5" aria-label={t.header.home}>
          <Mark height={14} color="var(--ink)" />
          <Wordmark size={16} dark={false} />
        </Link>
        <span className="font-bold">{top ? o.apps[top.k] : "Finder"}</span>
        {o.menus.map((m) => (
          <span key={m} className="hidden md:inline">
            {m}
          </span>
        ))}
        <span className="flex-1" />
        <button type="button" onClick={exit} className="flex items-center gap-1.5 font-medium text-terra">
          <Icon name="exit" size={14} />
          {o.exitDesktop}
        </button>
        <span className="font-medium tabular-nums">
          {fmt(now, lang, { weekday: "short", day: "numeric", month: "short" })} · {fmt(now, lang, { hour: "2-digit", minute: "2-digit", hour12: false })}
        </span>
      </div>

      {/* Widgets */}
      <div className="absolute left-8 top-[58px] z-0 hidden w-[232px] flex-col gap-[18px] md:flex">
        <div className="flex h-[140px] flex-col gap-1 rounded-3xl border border-ink/6 bg-blush50/85 p-5">
          <span className="text-[11px] font-medium tracking-[.1em]">{o.city}</span>
          <span className="text-[52px] font-bold leading-none tracking-[-0.04em] tabular-nums">{fmt(now, lang, { hour: "2-digit", minute: "2-digit", hour12: false }, "Africa/Porto-Novo") || " "}</span>
          <span className="text-[13px] text-muted">{fmt(now, lang, { weekday: "long", day: "numeric", month: "long" }, "Africa/Porto-Novo")}</span>
        </div>
        <button type="button" onClick={() => open("Contact")} className="flex flex-col gap-2 rounded-3xl p-5 text-left" style={{ background: "linear-gradient(180deg,var(--terra),var(--night))" }}>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#2BB673]" />
            <span className="text-xs font-bold tracking-[.06em] text-blush">{o.open}</span>
          </span>
          <span className="text-[13px] text-blush50">{o.openDesk}</span>
          <span className="flex items-center gap-1.5 text-sm font-semibold text-blush50">
            {o.contactMe} <Icon name="right" size={16} />
          </span>
        </button>
      </div>

      {/* Icônes du bureau (double-clic) */}
      <div className="absolute right-6 top-14 z-0 flex flex-col items-center gap-3.5">
        {ORDER.map((k) => (
          <button key={k} type="button" onDoubleClick={() => open(k)} onKeyDown={(e) => e.key === "Enter" && open(k)} className="group flex w-24 flex-col items-center gap-1.5" aria-label={o.apps[k]}>
            <span className="flex h-14 w-14 items-center justify-center rounded-[15px] border border-white/12 shadow-[0_6px_14px_rgb(0_0_0/0.18)] group-focus:ring-2 group-focus:ring-terra" style={{ background: k === "CV" ? "var(--terraDeep)" : APPS[k].bg, color: APPS[k].fg }}>
              <Icon name={k === "CV" ? "file" : "folder"} size={25} />
            </span>
            <span className="rounded px-1 text-xs font-medium group-focus:bg-terra group-focus:text-blush50">{k === "CV" ? "CV_Rasane.pdf" : o.apps[k]}</span>
          </button>
        ))}
      </div>

      {/* Fenêtres */}
      {wins.map((w, i) =>
        w.min ? null : (
          <section
            key={w.k}
            aria-label={o.apps[w.k]}
            onPointerDown={() => top?.k !== w.k && setWins((ws) => [...ws.filter((x) => x.k !== w.k), w])}
            className="absolute flex h-[600px] max-h-[calc(100dvh-140px)] w-[880px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-2xl border border-ink/10 bg-bg text-tx shadow-[0_30px_60px_rgb(30_20_22/0.22)]"
            style={{ left: w.x, top: w.y, zIndex: 10 + i }}
          >
            <div
              className="flex shrink-0 cursor-grab items-center gap-2 bg-bg2 px-4 py-3 active:cursor-grabbing"
              onPointerDown={(e) => {
                drag.current = { k: w.k, dx: e.clientX - w.x, dy: e.clientY - w.y };
              }}
            >
              <button type="button" aria-label={o.close} onClick={() => close(w.k)} className="h-3 w-3 rounded-full bg-[#FF5F57]" />
              <button type="button" aria-label="Minimize" onClick={() => minimize(w.k)} className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
              <span className="h-3 w-3 rounded-full bg-[#28C840]" />
              <span className="flex-1 text-center text-[13px] font-semibold">{o.apps[w.k]}</span>
              <span className="w-[52px]" />
            </div>
            <div className="flex min-h-0 flex-1">
              <nav className="hidden w-[200px] shrink-0 flex-col gap-1 bg-bg2 px-3 py-4 md:flex" aria-label={o.favorites}>
                <span className="px-2.5 pb-1 text-[11px] font-semibold tracking-[.08em] text-mu">{o.favorites}</span>
                {ORDER.map((k) => (
                  <button key={k} type="button" onClick={() => open(k)} className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm ${k === w.k ? "bg-soft font-semibold" : "hover:bg-soft/60"}`}>
                    <Icon name={APPS[k].ic} size={16} className="text-ac" />
                    {o.apps[k]}
                  </button>
                ))}
              </nav>
              <div className="flex min-w-0 flex-1 flex-col gap-4 overflow-y-auto p-6">
                {w.k === "Projects" ? (
                  <>
                    <div className="flex items-center justify-between">
                      <h2 className="text-[22px] font-bold">{o.apps.Projects}</h2>
                      <span className="flex items-center gap-1.5 rounded-full bg-bg2 px-3 py-1.5 text-[13px] text-mu">
                        <Icon name="search" size={14} />
                        {o.search}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">
                      {projects.map((p) => (
                        <Link key={p.slug} href={href(lang, `/projects/${p.slug}`)} className="group flex flex-col items-center gap-2">
                          <span className="h-[130px] w-full overflow-hidden rounded-xl transition-transform group-hover:-translate-y-0.5" style={{ containerType: "inline-size" }}>
                            <FakeSite i={p.shot} tall={1.6} />
                          </span>
                          <span className="flex items-center gap-1.5">
                            <span className="text-[13px] font-medium">{`{{Projet ${p.slug.split("-")[1]}}}`}</span>
                            <SoloTeam team={p.team} labels={{ solo: t.projects.solo, team: t.projects.team }} />
                          </span>
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <AppContent k={w.k} lang={lang} t={t} wide open={open} />
                )}
              </div>
            </div>
          </section>
        ),
      )}

      {/* Dock */}
      <div className="absolute bottom-3.5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2.5 rounded-[22px] border border-white/50 bg-white/40 p-2.5 backdrop-blur-[30px]">
        <AppIcon k="Home" size={50} onClick={exit} />
        {ORDER.map((k) => (
          <AppIcon key={k} k={k} size={50} onClick={() => open(k)} />
        ))}
        <span className="h-10 w-px bg-ink/20" />
        <AppIcon k="Exit" size={50} onClick={exit} />
      </div>
    </div>
  );
}
