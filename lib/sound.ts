"use client";
// Sons du site, synthétisés en Web Audio (aucun fichier à charger).
// Jamais joués avant un geste du visiteur (toucher de l'écran d'intro, clic sur le menu…).

let ac: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let muted = false;

export function setMuted(m: boolean) {
  muted = m;
}

function A(): boolean {
  if (typeof window === "undefined") return false;
  if (!ac) {
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ac = new Ctx();
      const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
      const d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      noise = b;
    } catch {
      return false;
    }
  }
  if (ac.state === "suspended") void ac.resume();
  return !muted;
}

function env(g: GainNode, t: number, a: number, peak: number, dur: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
}

function tone(f1: number, f2: number, dur: number, peak: number, type: OscillatorType = "sine") {
  if (!A() || !ac) return;
  const t = ac.currentTime;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f1, t);
  o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  env(g, t, 0.01, peak, dur);
  o.connect(g).connect(ac.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function swoosh(f1: number, f2: number, dur: number, peak: number, q = 1.2) {
  if (!A() || !ac || !noise) return;
  const t = ac.currentTime;
  const s = ac.createBufferSource();
  const f = ac.createBiquadFilter();
  const g = ac.createGain();
  s.buffer = noise;
  f.type = "bandpass";
  f.Q.value = q;
  f.frequency.setValueAtTime(f1, t);
  f.frequency.exponentialRampToValueAtTime(f2, t + dur);
  env(g, t, dur * 0.45, peak, dur);
  s.connect(f).connect(g).connect(ac.destination);
  s.start(t);
  s.stop(t + dur + 0.05);
}

export const SND = {
  unlock: () => A(),
  touch() { tone(520, 1040, 0.12, 0.25); setTimeout(() => tone(1040, 1560, 0.18, 0.12), 60); },
  zoom() { swoosh(300, 3200, 0.7, 0.5); tone(120, 45, 0.9, 0.35); },
  down() { swoosh(2600, 400, 0.55, 0.35); },
  slide() { swoosh(900, 2200, 0.35, 0.22, 2); },
  grow() { swoosh(250, 1800, 0.6, 0.35); tone(196, 392, 0.6, 0.08, "triangle"); },
  color() { tone(392, 392, 0.9, 0.1, "triangle"); setTimeout(() => tone(587, 587, 1.1, 0.08, "triangle"), 90); },
  flood() { swoosh(120, 900, 1.1, 0.6, 0.7); tone(55, 38, 1.4, 0.45); },
  key() {
    if (!A() || !ac || !noise) return;
    const t = ac.currentTime;
    const s = ac.createBufferSource();
    const f = ac.createBiquadFilter();
    const g = ac.createGain();
    s.buffer = noise;
    f.type = "highpass";
    f.frequency.value = 1800 + Math.random() * 1500;
    env(g, t, 0.002, 0.14 + Math.random() * 0.08, 0.035);
    s.connect(f).connect(g).connect(ac.destination);
    s.start(t, Math.random());
    s.stop(t + 0.05);
    tone(140 + Math.random() * 60, 90, 0.03, 0.08, "square");
  },
  chime() { tone(880, 880, 1.2, 0.12); setTimeout(() => tone(1318, 1318, 1.4, 0.09), 120); setTimeout(() => tone(1760, 1760, 1.6, 0.06), 240); },
  open() { swoosh(380, 2600, 0.42, 0.32); setTimeout(() => tone(700, 1050, 0.08, 0.12), 300); },
  close() { swoosh(2600, 380, 0.35, 0.25); },
  tick() { tone(1200, 900, 0.05, 0.08); },
};

/** Les sons de l'interface (menu, apps) ne jouent qu'après un premier geste. */
export function canPlay(): boolean {
  return !!ac;
}
