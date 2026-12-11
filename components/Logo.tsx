// Logo LadyCreAItive : marque en lames (L + lame du haut, sans étincelle)
// + mot-symbole en Instrument Serif, « AI » en italique avec dégradé (comme brAIn).
import { useId } from "react";

export const MARK_PATHS = [
  "M62 6 L100 6 L62 100 C104 96,150 88,196 72 C166 108,118 138,14 150 Z",
  "M108 6 L184 6 L172 34 L96 34 Z",
];

export function Mark({ height = 24, className, color = "currentColor", style }: { height?: number; className?: string; color?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 200 160" width={Math.round(height * 1.25)} height={height} className={className} style={style} aria-hidden="true">
      <path d={MARK_PATHS[0]} fill={color} />
      <path d={MARK_PATHS[1]} fill={color} />
    </svg>
  );
}

/** « AI » : dégradé blanc → blush → rose sur fond sombre, terracotta → encre sur fond clair. */
export function Wordmark({ size = 24, dark = true, className, baseColor }: { size?: number; dark?: boolean; className?: string; baseColor?: string }) {
  const grad = dark
    ? "linear-gradient(180deg,#FFFFFF 0%,#F7D6CF 50%,#E8A598 100%)"
    : "linear-gradient(180deg,#B0503E 0%,#8E3B2D 50%,#1E1416 100%)";
  return (
    <span
      className={className}
      style={{ fontFamily: "var(--font-serif)", fontSize: size, lineHeight: 1, letterSpacing: "-0.01em", color: baseColor ?? (dark ? "var(--blush50)" : "var(--ink)"), whiteSpace: "nowrap" }}
    >
      LadyCre
      <span
        style={{ fontStyle: "italic", fontSize: "1.08em", letterSpacing: "0.02em", background: grad, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", paddingRight: "0.04em" }}
      >
        AI
      </span>
      tive
    </span>
  );
}

export function LogoFull({ size = 24, dark = true, markColor, className }: { size?: number; dark?: boolean; markColor?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center ${className ?? ""}`} style={{ gap: Math.round(size * 0.3) }}>
      <Mark height={Math.round(size * 0.95)} color={markColor ?? (dark ? "var(--blush50)" : "var(--ink)")} />
      <Wordmark size={size} dark={dark} />
    </span>
  );
}

/** Logo du lab : creAtIveNOLIMIT (A et I en Extra Bold accent, NOLIMIT en serif italique). */
export function LabLogo({ size = 38, dark = true, as: Tag = "span" }: { size?: number; dark?: boolean; as?: "span" | "h1" }) {
  const acc = dark ? "var(--blush)" : "var(--ac)";
  return (
    <Tag style={{ fontSize: size, fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1, color: dark ? "var(--blush50)" : "var(--tx)" }}>
      cre<b style={{ fontWeight: 800, color: acc }}>A</b>t<b style={{ fontWeight: 800, color: acc }}>I</b>ve
      <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400, letterSpacing: 0 }}>NOLIMIT</span>
    </Tag>
  );
}

/** Favicon / icône d'app : marque sur dégradé terracotta → nuit. */
export function AppMark({ size = 58 }: { size?: number }) {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B0503E" />
          <stop offset="1" stopColor="#140D0E" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill={`url(#${id})`} />
      <g transform="translate(27 31) scale(0.23)">
        <path d={MARK_PATHS[0]} fill="#FDF5F2" />
        <path d={MARK_PATHS[1]} fill="#FDF5F2" />
      </g>
    </svg>
  );
}
