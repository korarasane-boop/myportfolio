"use client";
// Vidéo de présentation façon cash.app : téléphone 4:5 au centre, textes à gauche et à droite
// (empilés sur téléphone). La carte grandit en arrivant à l'écran. Lecture muette automatique,
// bouton « Play with sound » (aucun navigateur ne permet le son sans geste du visiteur).
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

export function VideoStage({ src, poster, placeholder, fmt, playLabel, pauseLabel }: { src?: string; poster?: string; placeholder: string; fmt: string; playLabel: string; pauseLabel: string }) {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [k, setK] = useState(0.86);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setK(1);
      return;
    }
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.9)));
        setK(0.86 + 0.14 * p);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  const toggle = () => {
    const v = vid.current;
    if (v) {
      v.muted = sound;
      if (!sound) void v.play();
    }
    setSound(!sound);
  };

  return (
    <div
      ref={box}
      className="relative flex aspect-[4/5] w-full max-w-[350px] flex-col items-center justify-center gap-4 overflow-hidden rounded-[32px] shadow-[0_30px_60px_rgb(0_0_0/0.35)] lg:w-[500px] lg:max-w-none"
      style={{ transform: `scale(${k})`, background: "linear-gradient(180deg,var(--cocoa),var(--terraDeep) 50%,var(--rose))" }}
    >
      {src ? (
        <video ref={vid} className="absolute inset-0 h-full w-full object-cover" src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" />
      ) : (
        <>
          <span className="halo" style={{ width: 300, height: 300, left: 120, top: -60, background: "rgb(247 214 207/.35)" }} aria-hidden="true" />
          <p className="relative px-6 text-center font-serif text-[28px] italic text-blush50 lg:text-4xl">{placeholder}</p>
          <p className="label relative text-[11px] tracking-[.14em] text-blush">{fmt}</p>
        </>
      )}
      <button type="button" onClick={toggle} className="btn btn-blush relative z-10" aria-pressed={sound}>
        <Icon name={sound ? "pause" : "vol"} size={18} />
        {sound ? pauseLabel : playLabel}
      </button>
    </div>
  );
}
