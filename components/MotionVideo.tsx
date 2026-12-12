"use client";
import { useState } from "react";
import { Icon } from "./Icon";

/** Vidéo motion du projet (problème → solution → résultat). Sans lien vers le site : les boutons sont dessous. */
export function MotionVideo({ src, label, line, play, pause }: { src?: string; label: string; line: string; play: string; pause: string }) {
  const [on, setOn] = useState(false);
  return (
    <div
      className="relative flex h-[420px] w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-[28px] p-6 lg:h-[600px]"
      style={{ background: "linear-gradient(180deg,var(--cocoa),var(--terraDeep) 55%,var(--rose))" }}
    >
      {src ? (
        <video className="absolute inset-0 h-full w-full object-cover" src={src} autoPlay muted={!on} loop playsInline />
      ) : (
        <>
          <span className="halo" style={{ width: 360, height: 360, left: "55%", top: -80, background: "rgb(247 214 207/.3)" }} aria-hidden="true" />
          <span className="label relative tracking-[.3em] text-blush">{label}</span>
          <p className="relative max-w-[300px] text-center font-serif text-[28px] italic leading-[1.1] text-blush50 lg:max-w-[900px] lg:text-[52px]">{line}</p>
        </>
      )}
      <button type="button" onClick={() => setOn(!on)} aria-pressed={on} className="btn btn-blush relative">
        <Icon name={on ? "pause" : "vol"} size={18} />
        {on ? pause : play}
      </button>
    </div>
  );
}
