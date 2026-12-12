// Capture de projet provisoire (en attendant les vraies captures de Rasane).
// Quand une vraie image existe, <Scroller src="…"> l'affiche à la place.
const PAL: [string, string, boolean][] = [
  ["var(--blush)", "var(--rose)", true],
  ["var(--cocoa)", "var(--terraDeep)", false],
  ["var(--champagne)", "var(--blush)", true],
  ["var(--terra)", "var(--night)", false],
  ["var(--blush50)", "var(--blush200)", true],
  ["var(--night)", "var(--terra)", false],
];

export function FakeSite({ i, tall = 1, className = "", style }: { i: number; tall?: number; className?: string; style?: React.CSSProperties }) {
  const [a, b, light] = PAL[i % 6];
  const c = light ? "30 20 22" : "253 245 242";
  const box = light ? "255 255 255" : c;
  return (
    <div
      className={`site flex w-full flex-col ${className}`}
      style={{ background: `linear-gradient(180deg, ${a}, ${b})`, height: `${tall * 100}%`, padding: "5cqw", gap: "3cqw", ...style }}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <span style={{ fontFamily: "var(--font-serif)", fontSize: "max(9px, 3.5cqw)", color: light ? "var(--ink)" : "var(--blush50)" }}>{`{{Projet ${(i % 6) + 1}}}`}</span>
        <span style={{ width: "25%", height: "1.6cqw", minHeight: 4, borderRadius: 4, background: `rgb(${c} / .35)` }} />
      </div>
      <span style={{ width: "70%", height: "5cqw", minHeight: 6, borderRadius: 4, background: `rgb(${c} / .85)` }} />
      <span style={{ width: "50%", height: "5cqw", minHeight: 6, borderRadius: 4, background: `rgb(${c} / .85)` }} />
      <span style={{ flex: "0 0 auto", height: "30cqw", borderRadius: "3cqw", background: `rgb(${box} / ${light ? 0.55 : 0.12})` }} />
      <div className="flex" style={{ gap: "3cqw" }}>
        {[0, 1, 2].map((k) => (
          <span key={k} style={{ flex: 1, height: "14cqw", borderRadius: 6, background: `rgb(${box} / ${light ? 0.45 : 0.1})` }} />
        ))}
      </div>
      <span style={{ flex: "0 0 auto", height: "22cqw", borderRadius: "3cqw", background: `rgb(${box} / ${light ? 0.35 : 0.08})` }} />
      <span style={{ width: "60%", height: "4cqw", borderRadius: 4, background: `rgb(${c} / .5)` }} />
      <span style={{ flex: "0 0 auto", height: "30cqw", borderRadius: "3cqw", background: `rgb(${box} / ${light ? 0.5 : 0.1})` }} />
      <div className="flex" style={{ gap: "3cqw" }}>
        {[0, 1].map((k) => (
          <span key={k} style={{ flex: 1, height: "20cqw", borderRadius: 6, background: `rgb(${box} / ${light ? 0.4 : 0.09})` }} />
        ))}
      </div>
      <span style={{ flex: "0 0 auto", height: "16cqw", borderRadius: "3cqw", background: `rgb(${box} / ${light ? 0.3 : 0.07})` }} />
    </div>
  );
}

/** Résultat qui défile tout seul (comme une vidéo d'auto-scroll), chacun à son rythme. */
export function Scroller({ i, label, className = "", style, src, alt = "" }: { i: number; label?: string; className?: string; style?: React.CSSProperties; src?: string; alt?: string }) {
  const dur = 12 + (i % 4) * 2.5;
  return (
    <div className={`scroller ${className}`} style={{ containerType: "inline-size", ...style }}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="site w-full" style={{ ["--dist" as string]: "-44%", ["--dur" as string]: `${dur}s` } as React.CSSProperties} />
      ) : (
        <FakeSite i={i} tall={1.8} style={{ ["--dist" as string]: "-44%", ["--dur" as string]: `${dur}s`, ["--delay" as string]: `${-(i % 3) * 1.7}s` } as React.CSSProperties} />
      )}
      <span className="absolute right-1.5 top-1/4 h-[30%] w-1 rounded bg-night/45" aria-hidden="true" />
      {label && (
        <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-night/70 px-2.5 py-[5px] text-[11px] font-medium text-blush50">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
          {label}
        </span>
      )}
    </div>
  );
}

/** Carte navigateur (barre avec pastilles + URL) contenant la capture qui défile. */
export function BrowserCard({ i, url, label, className = "", style }: { i: number; url: string; label?: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`flex flex-col overflow-hidden rounded-[22px] border border-ink/10 bg-white shadow-[0_30px_60px_rgb(30_20_22/0.22)] lg:rounded-[20px] ${className}`} style={style}>
      <div className="flex shrink-0 items-center gap-1.5 px-3.5 py-2.5">
        {[0.5, 0.3, 0.18].map((o) => (
          <span key={o} className="h-[9px] w-[9px] rounded-full" style={{ background: `rgb(30 20 22 / ${o})` }} />
        ))}
        <span className="ml-1 flex-1 truncate rounded-full bg-blush50 px-3 py-1 text-[11px] text-muted">{url}</span>
      </div>
      <Scroller i={i} label={label} className="min-h-0 flex-1" />
    </div>
  );
}
