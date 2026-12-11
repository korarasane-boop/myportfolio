"use client";
// iPhone mode : écran d'accueil (widgets, apps, dock) ; chaque icône ouvre l'app en plein écran.
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { href, type Locale } from "@/lib/i18n";
import { SND } from "@/lib/sound";
import type { Messages } from "@/messages/en";
import { Icon } from "../Icon";
import { Mark } from "../Logo";
import { APPS, AppContent, AppIcon, type AppKey } from "./apps";
import { fmt, useNow } from "./clock";
import { Wall } from "./Wall";

const TZ = "Africa/Porto-Novo";

export function PhoneOS({ lang, t }: { lang: Locale; t: Messages }) {
  const o = t.os;
  const router = useRouter();
  const now = useNow();
  const [app, setApp] = useState<AppKey | null>(null);
  const [on, setOn] = useState(false);

  const open = (k: AppKey) => {
    SND.tick();
    setApp(k);
    requestAnimationFrame(() => requestAnimationFrame(() => setOn(true)));
  };
  const close = () => {
    setOn(false);
    setTimeout(() => setApp(null), 320);
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const goHome = () => router.push(href(lang, "/"));
  const label = (k: AppKey) => (k === "Certifications" ? o.certifs : o.apps[k]);

  return (
    <div data-theme="light" className="flex min-h-[100dvh] items-center justify-center bg-night sm:p-6">
      {/* Sur ordinateur, l'écran est présenté dans un cadre de téléphone */}
      <div className="relative h-[100dvh] w-full overflow-hidden sm:h-[844px] sm:w-[390px] sm:rounded-[54px] sm:border-[10px] sm:border-black sm:shadow-[0_40px_100px_rgb(0_0_0/0.5)]">
        <Wall />
        <div className="relative flex h-full flex-col">
          {/* Barre d'état */}
          <div className="flex items-center justify-between pl-8 pr-7 pt-3.5 text-ink">
            <span className="text-base font-semibold tabular-nums">{fmt(now, lang, { hour: "2-digit", minute: "2-digit", hour12: false }) || " "}</span>
            <span className="text-[13px] font-semibold">5G&nbsp;&nbsp;100%</span>
          </div>
          <div className="flex flex-col gap-[18px] px-5 pt-[18px]">
            {/* Widget profil */}
            <button type="button" onClick={() => open("Contact")} className="flex flex-col gap-3.5 rounded-[28px] border border-ink/6 bg-white/55 p-[18px] text-left backdrop-blur-[30px]">
              <span className="flex items-center gap-3.5">
                <span className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full" style={{ background: "linear-gradient(135deg,var(--terra),var(--night))" }}>
                  <Mark height={26} color="var(--blush50)" />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="font-serif text-2xl text-ink">
                    Rasane <em className="text-terra">KORA</em>
                  </span>
                  <span className="text-xs text-muted">{o.role}</span>
                </span>
              </span>
              <span className="h-px bg-ink/10" />
              <span className="flex items-center justify-between gap-2">
                <span className="flex flex-col gap-1">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#2BB673]" />
                    <span className="text-[13px] font-bold tracking-[.06em] text-terra">{o.open}</span>
                  </span>
                  <span className="text-xs text-muted">{o.openPhone}</span>
                </span>
                <Icon name="right" size={18} className="shrink-0 text-terra" />
              </span>
            </button>
            {/* Horloge + vidéo */}
            <div className="flex gap-3.5">
              <div className="flex h-[150px] flex-1 flex-col gap-0.5 rounded-3xl bg-blush50/85 p-4 text-ink">
                <span className="text-[11px] font-medium tracking-[.1em]">{o.city}</span>
                <span className="text-[46px] font-bold leading-none tracking-[-0.04em] tabular-nums">{fmt(now, lang, { hour: "2-digit", minute: "2-digit", hour12: false }, TZ) || " "}</span>
                <span className="text-[13px] text-muted">{fmt(now, lang, { weekday: "short", day: "numeric", month: "short" }, TZ)}</span>
              </div>
              <a
                href={href(lang, "/#intro-video")}
                className="flex h-[150px] flex-1 flex-col justify-between rounded-3xl p-4"
                style={{ background: "linear-gradient(180deg,var(--terra),var(--night))" }}
              >
                <span className="flex items-center justify-between">
                  <span className="text-[11px] font-medium tracking-[.1em] text-blush">{o.introVideo}</span>
                  <span className="rounded-full bg-blush50 p-1.5 text-terra">
                    <Icon name="play" size={12} />
                  </span>
                </span>
                <span className="text-lg font-bold leading-tight text-blush50">{o.meet}</span>
              </a>
            </div>
            {/* Apps */}
            <div className="flex flex-col gap-[18px] pt-1.5">
              <div className="flex justify-between">
                {(["Projects", "The lab", "Podcast", "About"] as AppKey[]).map((k) => (
                  <AppIcon key={k} k={k} size={64} label={label(k)} onClick={() => open(k)} />
                ))}
              </div>
              <div className="flex gap-[31px]">
                {(["CV", "Certifications", "Contact"] as AppKey[]).map((k) => (
                  <AppIcon key={k} k={k} size={64} label={label(k)} onClick={() => open(k)} />
                ))}
              </div>
            </div>
          </div>
          {/* Recherche + dock */}
          <div className="absolute bottom-[158px] left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/50 px-3.5 py-2 text-[13px] font-medium text-ink">
            <Icon name="search" size={14} />
            {o.search}
          </div>
          <div className="absolute bottom-5 left-3 right-3 flex h-[92px] items-center justify-between rounded-[34px] border border-white/40 bg-white/35 px-[22px] backdrop-blur-[30px]">
            <AppIcon k="Projects" size={58} onClick={() => open("Projects")} />
            <AppIcon k="Contact" size={58} onClick={() => open("Contact")} />
            <AppIcon k="Exit" size={58} onClick={goHome} label={undefined} />
          </div>
          <span className="absolute bottom-2 left-1/2 h-[5px] w-[134px] -translate-x-1/2 rounded-[3px] bg-ink/80" />
        </div>

        {/* App ouverte */}
        {app && (
          <div className="absolute inset-0 z-10" role="dialog" aria-modal="true" aria-label={o.apps[app]}>
            <button type="button" aria-label={o.close} onClick={close} className="absolute inset-0 bg-night/35 backdrop-blur-[20px] transition-opacity duration-300" style={{ opacity: on ? 1 : 0 }} />
            <div
              className="absolute inset-x-0 bottom-0 top-[50px] flex flex-col gap-4 overflow-y-auto rounded-t-[34px] bg-bg px-5 pb-6 pt-2.5 text-tx shadow-[0_-8px_30px_rgb(0_0_0/0.3)]"
              style={{ transform: on ? "none" : "translateY(30%) scale(.6)", opacity: on ? 1 : 0, transition: "transform .32s cubic-bezier(.22,1,.36,1), opacity .25s", transformOrigin: "50% 40%" }}
            >
              <span className="mx-auto h-[5px] w-10 shrink-0 rounded-[3px] bg-line" />
              <div className="flex items-center justify-between">
                <button type="button" onClick={close} className="flex items-center gap-1 text-[15px] font-medium text-ac">
                  <Icon name="left" size={18} />
                  {o.home}
                </button>
                <span className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ background: APPS[app].bg, color: APPS[app].fg }}>
                    <Icon name={APPS[app].ic} size={15} />
                  </span>
                  <span className="text-[17px] font-bold">{o.apps[app]}</span>
                </span>
                <button type="button" onClick={close} aria-label={o.close} className="rounded-full bg-bg2 p-[7px]">
                  <Icon name="close" size={14} />
                </button>
              </div>
              <AppContent k={app} lang={lang} t={t} open={(k) => setApp(k)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
