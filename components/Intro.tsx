"use client";
// Intro façon factivewear (prototype v5, écrans Intro 0 → 11) :
// 0. écran rose « Touch the screen » avec le logo complet
// 1. la marque grandit devant la 1re capture, « CreAItiveNOLIMIT » dessous
// 2-5. la marque se pose en bas au centre, les captures de projets se succèdent (une à la fois)
// 6. la marque revient au centre, le fond se floute ; 6b. elle prend sa couleur encre
// 7. la couleur envahit l'écran ; 8-11. texte tapé avec son de clavier, puis fondu vers l'accueil.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { SND } from "@/lib/sound";
import type { Messages } from "@/messages/en";
import { FakeSite } from "./FakeSite";
import { Mark, Wordmark } from "./Logo";

const SHOTS = [0, 3, 5, 2];
// délai avant l'étape suivante (ms), compté depuis le début de l'étape
const NEXT: Record<number, number> = { 1: 2400, 2: 1700, 3: 1800, 4: 1800, 5: 1800, 6: 1600, 7: 1100, 8: 1400 };
// durée de l'animation de chaque étape (s)
const DUR: Record<number, number> = { 1: 1.0, 2: 0.8, 3: 0.8, 4: 0.8, 5: 0.8, 6: 0.8, 7: 0.6, 8: 0.9, 9: 0.3 };

export const INTRO_SCRIPT = `(function(){try{if(sessionStorage.getItem('introSeen')||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro-seen')}else{document.documentElement.classList.add('intro-on')}}catch(e){}})()`;

export function Intro({ t }: { t: Messages["intro"] }) {
  const [alive, setAlive] = useState(true);
  const [step, setStep] = useState(0); // 0..9 (7 = 6b, 8 = encre, 9 = texte tapé)
  const [typed, setTyped] = useState<string[]>([]);
  const [leaving, setLeaving] = useState(false);
  const [desk, setDesk] = useState(false);
  const [vh, setVh] = useState(844);
  const [start, setStart] = useState<{ x: number; y: number; s: number } | null>(null);
  const markRef = useRef<HTMLSpanElement>(null);
  const timers = useRef<number[]>([]);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem("introSeen", "1");
    } catch {}
    setLeaving(true);
    document.documentElement.classList.remove("intro-on");
    timers.current.push(window.setTimeout(() => setAlive(false), 750));
  }, []);

  // déjà vue pendant cette session (ou animations réduites) : pas d'intro
  // lecture unique du navigateur (session, taille d'écran) au montage
  /* eslint-disable react-hooks/set-state-in-effect */
  useLayoutEffect(() => {
    if (document.documentElement.classList.contains("intro-seen")) {
      setAlive(false);
      return;
    }
    setDesk(matchMedia("(min-width: 1024px)").matches);
    setVh(window.innerHeight);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // position de la marque dans le logo complet : mesurée après la mise en page finale
  // (taille ordinateur, polices chargées) et à chaque redimensionnement
  useLayoutEffect(() => {
    if (step !== 0) return;
    const measure = () => {
      const d = matchMedia("(min-width: 1024px)").matches;
      setDesk(d);
      setVh(window.innerHeight);
      const r = markRef.current?.getBoundingClientRect();
      if (r && r.height) setStart({ x: r.left + r.width / 2, y: r.top + r.height / 2, s: r.height });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [desk, step]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // enchaînement automatique des étapes
  useEffect(() => {
    if (step === 0 || step >= 9) return;
    const snd = [null, SND.zoom, SND.down, SND.slide, SND.slide, SND.slide, SND.grow, SND.color, SND.flood][step];
    snd?.();
    const id = window.setTimeout(() => setStep((s) => s + 1), NEXT[step]);
    timers.current.push(id);
    return () => clearTimeout(id);
  }, [step]);

  // texte tapé, lettre par lettre, avec un son de clavier
  useEffect(() => {
    if (step !== 9) return;
    const lines = [t.l1, t.l2, t.l3];
    let li = 0;
    let ci = 0;
    let cancelled = false;
    const tick = () => {
      if (cancelled) return;
      if (li >= lines.length) {
        timers.current.push(window.setTimeout(finish, 1200));
        return;
      }
      ci++;
      const ch = lines[li][ci - 1];
      if (ch && ch !== " ") SND.key();
      // valeur calculée tout de suite (li/ci changent juste après)
      const next = [...lines.slice(0, li), lines[li].slice(0, ci)];
      setTyped(next);
      let delay = 34 + Math.random() * 30;
      if (ci >= lines[li].length) {
        li++;
        ci = 0;
        delay = 260;
      }
      timers.current.push(window.setTimeout(tick, delay));
    };
    timers.current.push(window.setTimeout(tick, 250));
    return () => {
      cancelled = true;
    };
  }, [step, t, finish]);

  const begin = () => {
    if (step !== 0) return;
    SND.unlock();
    SND.touch();
    setStep(1);
  };

  if (!alive) return null;

  // ---- géométrie de la marque (centre et hauteur en px) pour chaque étape
  const big = desk ? 210 : 118;
  const small = desk ? 40 : 30;
  const mid = desk ? 250 : 150;
  const cy = vh * 0.44;
  const by = vh - (desk ? 86 : 78);
  const BASE = 100; // hauteur réelle du SVG, mis à l'échelle
  type G = { y: number; h: number; sig: number; sigDy: number };
  const geo: Record<number, G> = {
    1: { y: cy, h: big, sig: desk ? 30 : 17, sigDy: big * 0.5 + (desk ? 40 : 26) },
    2: { y: by, h: small, sig: desk ? 12 : 9, sigDy: small * 0.5 + 14 },
    6: { y: cy, h: mid, sig: desk ? 36 : 20, sigDy: mid * 0.5 + (desk ? 44 : 28) },
    8: { y: cy, h: vh * 7, sig: desk ? 36 : 20, sigDy: vh * 3.6 },
  };
  const g = step >= 8 ? geo[8] : step >= 6 ? geo[6] : step >= 2 ? geo[2] : geo[1];
  const shot = step <= 1 ? 0 : step >= 5 ? 3 : step - 2;
  const d = DUR[step] ?? 0.8;
  const ease = step === 8 ? "cubic-bezier(.55,0,.9,.4)" : "cubic-bezier(.65,0,.25,1)";
  const tr = (p: string) => `${p} ${d}s ${ease}`;
  const inkMark = step >= 7;

  const markStyle: React.CSSProperties =
    step === 0
      ? start
        ? { transform: `translate(${start.x}px, ${start.y}px) translate(-50%, -50%) scale(${start.s / BASE})`, color: "var(--ink)", opacity: 1 }
        : { opacity: 0 }
      : {
          transform: `translate(50vw, ${g.y}px) translate(-50%, -50%) scale(${g.h / BASE})`,
          color: inkMark ? "var(--night)" : "var(--blush50)",
          opacity: step >= 9 ? 0 : 1,
          transition: `${tr("transform")}, color ${d}s ease, opacity .3s`,
        };

  return (
    <div
      className="intro fixed inset-0 z-[70] overflow-hidden bg-night text-blush50"
      style={{ opacity: leaving ? 0 : 1, transition: "opacity .7s ease", cursor: step === 0 ? "pointer" : "default" }}
      onClick={begin}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && begin()}
      role="dialog"
      aria-label="LadyCreAItive — intro"
    >
      {/* Captures de projets : une à la fois, la suivante monte du bas en apparaissant */}
      <div className="absolute inset-0" style={{ filter: step >= 6 ? `blur(${step >= 8 ? 60 : desk ? 44 : 28}px)` : "none", transition: tr("filter"), containerType: "inline-size" }}>
        {SHOTS.map((s, i) => {
          const dd = i - shot;
          return (
            <div
              key={i}
              className="absolute inset-0"
              style={{
                transform: dd < 0 ? "translateY(-8%)" : dd === 0 ? "none" : "translateY(22%)",
                opacity: dd > 0 ? 0 : 1,
                transition: `transform ${d}s cubic-bezier(.7,0,.2,1), opacity ${d}s`,
              }}
            >
              <FakeSite i={s} className="h-full" style={{ height: "100%" }} />
            </div>
          );
        })}
      </div>
      {/* Voile */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgb(20 13 14/.2), rgb(20 13 14/.9))", opacity: [0, 0.25, 0.12, 0.12, 0.12, 0.12, 0.28, 0.05, 0.05, 0.05][step], transition: tr("opacity") }}
      />
      {/* Fond rose de l'écran 0 */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ background: "linear-gradient(180deg,#FDF5F2,#FBEAE5 55%,#F7D6CF)", opacity: step === 0 ? 1 : 0, transition: "opacity 1s cubic-bezier(.65,0,.25,1)" }}
      >
        <span className="absolute rounded-full" style={{ left: "40%", top: "-20%", width: "90vw", height: "90vw", background: "rgb(255 255 255/.8)", filter: "blur(80px)" }} />
        <span className="absolute rounded-full" style={{ left: "-30%", top: "60%", width: "90vw", height: "90vw", background: "rgb(242 196 186/.7)", filter: "blur(80px)" }} />
        <span className="absolute rounded-full" style={{ left: "50%", top: "75%", width: "70vw", height: "70vw", background: "rgb(232 165 152/.35)", filter: "blur(70px)" }} />
      </div>

      {/* Écran 0 : logo complet + accroche + « Touch the screen » */}
      <div
        className="absolute inset-x-0 flex flex-col items-center px-5"
        style={{ top: "42%", transform: `translateY(-50%) translateY(${step === 0 ? 0 : -30}px)`, opacity: step === 0 ? 1 : 0, transition: "opacity .6s, transform 1s cubic-bezier(.65,0,.25,1)", pointerEvents: "none" }}
      >
        <span className="inline-flex items-center" style={{ gap: desk ? 26 : 10 }}>
          <span ref={markRef} className="inline-flex" style={{ visibility: step === 0 && start ? "hidden" : "visible" }}>
            <Mark height={desk ? 92 : 36} color="var(--ink)" />
          </span>
          <Wordmark size={desk ? 88 : 34} dark={false} />
        </span>
      </div>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-[22px] px-5 text-center lg:gap-[30px]"
        style={{ top: `calc(42% + ${desk ? 74 : 40}px)`, transform: `translateY(${step === 0 ? 0 : 40}px)`, opacity: step === 0 ? 1 : 0, transition: "opacity .6s, transform 1s cubic-bezier(.65,0,.25,1)", pointerEvents: "none" }}
      >
        <p className="text-xs uppercase tracking-[.12em] text-muted lg:text-base lg:tracking-[.18em]">{t.hook}</p>
        <span className="h-0.5 w-20 bg-terra lg:w-[120px]" />
        <span className="flex flex-col items-center gap-3 pt-10 lg:pt-14">
          <span className="relative flex h-[58px] w-[58px] items-center justify-center rounded-full border border-ink/20 bg-white/45">
            <span className="absolute inset-0 animate-ping rounded-full border border-ink/20" />
            <span className="h-[18px] w-[18px] rounded-full bg-ink" />
          </span>
          <span className="text-sm font-semibold tracking-[.02em] text-ink">
            <span className="lg:hidden">{t.touch}</span>
            <span className="hidden lg:inline">{t.click}</span>
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[.1em] text-muted">{t.sound}</span>
        </span>
      </div>

      {/* Encre : la couleur du logo envahit l'écran */}
      <div className="absolute inset-0 bg-night" style={{ opacity: step >= 8 ? 1 : 0, transition: `opacity ${step >= 8 ? 0.7 : 0.3}s ${step >= 8 ? ".35s" : "0s"} ease-in` }} />

      {/* La marque (un seul calque animé d'un écran à l'autre) */}
      <span className="pointer-events-none absolute left-0 top-0 origin-center will-change-transform" style={markStyle} aria-hidden="true">
        <Mark height={BASE} />
      </span>

      {/* Signature */}
      <span
        className="pointer-events-none absolute left-1/2 whitespace-nowrap font-bold uppercase"
        style={{
          top: step === 0 ? cy + big * 0.5 + 30 : g.y + g.sigDy,
          transform: "translate(-50%, -50%)",
          fontSize: g.sig,
          letterSpacing: "0.28em",
          color: inkMark ? "var(--night)" : "var(--blush50)",
          opacity: step === 0 || step >= 8 ? 0 : 1,
          transition: `top ${d}s ${ease}, font-size ${d}s ${ease}, color ${d}s, opacity .4s`,
        }}
      >
        CreAItiveNOLIMIT
      </span>

      {/* Texte tapé */}
      {step >= 9 && (
        <div className="absolute inset-x-0 top-1/2 mx-auto flex max-w-[1000px] -translate-y-1/2 flex-col gap-3.5 px-5 lg:gap-[22px]" aria-live="polite">
          {typed.map((l, i) => (
            <p
              key={i}
              className={`font-serif leading-[1.15] ${i === 0 ? "text-[40px] italic text-blush lg:text-[76px]" : "text-[28px] text-blush50 lg:text-[50px]"}`}
            >
              {l}
              {i === typed.length - 1 && <span className="ml-0.5 inline-block animate-pulse font-sans font-light text-rose">|</span>}
            </p>
          ))}
        </div>
      )}

      {/* Skip */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
        className="glass-dark absolute right-4 top-[54px] rounded-full px-4 py-2 text-[13px] font-medium text-blush50 lg:right-10 lg:top-8"
        style={{ opacity: step === 0 ? 0 : 1, pointerEvents: step === 0 ? "none" : "auto", transition: "opacity .4s" }}
      >
        {t.skip}
      </button>
      {step === 0 && (
        <button type="button" className="sr-only" onClick={begin}>
          {t.touch}
        </button>
      )}
    </div>
  );
}
