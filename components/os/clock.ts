"use client";
import { useSyncExternalStore } from "react";

// Heure réelle, rafraîchie chaque seconde (rendu serveur : vide, pas d'écart d'hydratation).
const subs = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | null = null;
function subscribe(cb: () => void) {
  subs.add(cb);
  if (!timer) timer = setInterval(() => subs.forEach((s) => s()), 1000);
  return () => {
    subs.delete(cb);
    if (!subs.size && timer) {
      clearInterval(timer);
      timer = null;
    }
  };
}
const snap = () => Math.floor(Date.now() / 1000) * 1000;
export function useNow(): number {
  return useSyncExternalStore(subscribe, snap, () => 0);
}

export function fmt(now: number, lang: string, opts: Intl.DateTimeFormatOptions, tz?: string) {
  if (!now) return "";
  return new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { ...opts, timeZone: tz }).format(now);
}
