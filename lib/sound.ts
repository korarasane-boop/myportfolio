"use client";
// Sons du site, synthétisés en Web Audio (aucun fichier à charger).
// Jamais joués avant un geste du visiteur (toucher de l'écran d'intro, clic sur le menu…).
// Les sons de l'intro suivent la vidéo de référence : un « boum » grave et soufflé à chaque
// changement d'image, une longue montée (grave puis souffle) quand la couleur envahit l'écran,
// puis un clic sec et régulier par lettre tapée.

let ac: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let muted = false;
// bus de l'intro : coupé d'un coup au Skip ou à la fin, pour qu'aucun son ne traîne
let bus: GainNode | null = null;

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

function introOut(): AudioNode | null {
  if (!ac) return null;
  if (!bus) {
    bus = ac.createGain();
    bus.connect(ac.destination);
  }
  return bus;
}

function env(g: GainNode, t: number, a: number, peak: number, dur: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
}

function tone(f1: number, f2: number, dur: number, peak: number, type: OscillatorType = "sine", out?: AudioNode | null) {
  if (!A() || !ac) return;
  const t = ac.currentTime;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f1, t);
  o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  env(g, t, 0.01, peak, dur);
  o.connect(g).connect(out ?? ac.destination);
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

/** « Boum » grave et soufflé (~0,9 s) : montée 0,25 s, puis longue retombée. Énergie sous 500 Hz. */
function boom(peak = 0.55) {
  if (!A() || !ac || !noise) return;
  const out = introOut();
  if (!out) return;
  const t = ac.currentTime;
  // souffle grave
  const s = ac.createBufferSource();
  const lp = ac.createBiquadFilter();
  const g = ac.createGain();
  s.buffer = noise;
  lp.type = "lowpass";
  lp.Q.value = 0.9;
  lp.frequency.setValueAtTime(180, t);
  lp.frequency.linearRampToValueAtTime(420, t + 0.3);
  lp.frequency.exponentialRampToValueAtTime(160, t + 0.9);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + 0.25);
  g.gain.setValueAtTime(peak, t + 0.35);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
  s.connect(lp).connect(g).connect(out);
  s.start(t, Math.random());
  s.stop(t + 1);
  // corps sub-grave
  const o = ac.createOscillator();
  const og = ac.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(95, t);
  o.frequency.exponentialRampToValueAtTime(55, t + 0.9);
  og.gain.setValueAtTime(0.0001, t);
  og.gain.exponentialRampToValueAtTime(peak * 0.7, t + 0.25);
  og.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
  o.connect(og).connect(out);
  o.start(t);
  o.stop(t + 0.95);
}

/** Longue montée (~2,7 s) : gonflement grave puis souffle qui s'ouvre vers l'aigu, quand la couleur envahit l'écran. */
function riser() {
  if (!A() || !ac || !noise) return;
  const out = introOut();
  if (!out) return;
  const t = ac.currentTime;
  // 1) gonflement grave (0 → 0,9 s), qui retombe vers 2 s
  const o = ac.createOscillator();
  const og = ac.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(60, t);
  o.frequency.exponentialRampToValueAtTime(130, t + 0.9);
  o.frequency.exponentialRampToValueAtTime(70, t + 2);
  og.gain.setValueAtTime(0.0001, t);
  og.gain.exponentialRampToValueAtTime(0.45, t + 0.6);
  og.gain.exponentialRampToValueAtTime(0.0001, t + 2);
  o.connect(og).connect(out);
  o.start(t);
  o.stop(t + 2.05);
  const s1 = ac.createBufferSource();
  const lp = ac.createBiquadFilter();
  const g1 = ac.createGain();
  s1.buffer = noise;
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(200, t);
  lp.frequency.exponentialRampToValueAtTime(500, t + 0.9);
  g1.gain.setValueAtTime(0.0001, t);
  g1.gain.exponentialRampToValueAtTime(0.6, t + 0.7);
  g1.gain.exponentialRampToValueAtTime(0.0001, t + 1.9);
  s1.connect(lp).connect(g1).connect(out);
  s1.start(t);
  s1.stop(t + 2);
  // 2) souffle qui s'ouvre (0,6 → 2,7 s), centré vers 1,5–2 kHz
  const s2 = ac.createBufferSource();
  const bp = ac.createBiquadFilter();
  const g2 = ac.createGain();
  s2.buffer = noise;
  s2.loop = true;
  bp.type = "bandpass";
  bp.Q.value = 0.8;
  bp.frequency.setValueAtTime(500, t + 0.6);
  bp.frequency.exponentialRampToValueAtTime(1800, t + 1.2);
  bp.frequency.exponentialRampToValueAtTime(1500, t + 2.7);
  g2.gain.setValueAtTime(0.0001, t + 0.6);
  g2.gain.exponentialRampToValueAtTime(0.32, t + 1.05);
  g2.gain.exponentialRampToValueAtTime(0.0001, t + 2.7);
  s2.connect(bp).connect(g2).connect(out);
  s2.start(t + 0.6);
  s2.stop(t + 2.75);
}

/** Clic de frappe : très court (~20 ms), sec, centré vers 1,8 kHz. */
function key() {
  if (!A() || !ac || !noise) return;
  const out = introOut();
  if (!out) return;
  const t = ac.currentTime;
  const s = ac.createBufferSource();
  const f = ac.createBiquadFilter();
  const g = ac.createGain();
  s.buffer = noise;
  f.type = "bandpass";
  f.Q.value = 2.5;
  f.frequency.value = 1750 + Math.random() * 120;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.5, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);
  s.connect(f).connect(g).connect(out);
  s.start(t, Math.random());
  s.stop(t + 0.03);
  tone(1800, 1700, 0.018, 0.05, "sine", out);
}

export const SND = {
  unlock: () => A(),
  // intro (bus coupable)
  boom: () => boom(),
  riser,
  key,
  /** Coupe net tous les sons de l'intro en cours (Skip, fin de l'intro, retour à l'accueil). */
  stopIntro() {
    if (!ac || !bus) return;
    const old = bus;
    bus = null;
    const t = ac.currentTime;
    old.gain.cancelScheduledValues(t);
    old.gain.setValueAtTime(old.gain.value, t);
    old.gain.linearRampToValueAtTime(0, t + 0.08);
    setTimeout(() => old.disconnect(), 150);
  },
  // interface
  chime() { tone(880, 880, 1.2, 0.12); setTimeout(() => tone(1318, 1318, 1.4, 0.09), 120); setTimeout(() => tone(1760, 1760, 1.6, 0.06), 240); },
  open() { swoosh(380, 2600, 0.42, 0.32); setTimeout(() => tone(700, 1050, 0.08, 0.12), 300); },
  close() { swoosh(2600, 380, 0.35, 0.25); },
  tick() { tone(1200, 900, 0.05, 0.08); },
};

/** Les sons de l'interface (menu, apps) ne jouent qu'après un premier geste. */
export function canPlay(): boolean {
  return !!ac;
}
