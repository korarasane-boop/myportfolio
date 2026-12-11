import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

/** « I design & build *creative* … » → les mots entre étoiles en Instrument Serif italique. */
export function Mix({ text }: { text: string }) {
  const parts = text.split("*");
  return <>{parts.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p))}</>;
}

type BtnKind = "blush" | "ink" | "glass" | "glassL" | "link";
const KIND: Record<BtnKind, string> = {
  blush: "btn-blush",
  ink: "btn-ink",
  glass: "btn-glass glass-dark",
  glassL: "btn-glassL glass-light",
  link: "btn-link",
};

export function Btn({
  children,
  kind = "blush",
  href,
  icon,
  sm,
  external,
  download,
  onClick,
  className = "",
  type = "button",
  disabled,
}: {
  children: ReactNode;
  kind?: BtnKind;
  href?: string;
  icon?: string;
  sm?: boolean;
  external?: boolean;
  download?: boolean;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const cls = `btn ${KIND[kind]} ${sm ? "btn-sm" : ""} ${className}`;
  const inner = (
    <>
      {icon && <Icon name={icon} size={sm ? 16 : 18} />}
      <span>{children}</span>
      {kind === "link" && <Icon name="right" size={16} />}
    </>
  );
  if (href) {
    if (external || download || href.endsWith(".pdf"))
      return (
        <a href={href} className={cls} target={download ? undefined : "_blank"} rel="noopener noreferrer" download={download || undefined}>
          {inner}
        </a>
      );
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {inner}
    </button>
  );
}

export function Badge({ children, dark = true, href, icon }: { children: ReactNode; dark?: boolean; href?: string; icon?: string }) {
  const inner = (
    <>
      {icon ? (
        <Icon name={icon} size={14} className={dark ? "text-blush" : "text-ac"} />
      ) : (
        <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-blush" : "bg-ac"}`} />
      )}
      <span className={dark ? "text-blush50" : "text-tx"}>{children}</span>
      {href && <Icon name="right" size={14} className={dark ? "text-blush" : "text-ac"} />}
    </>
  );
  const cls = `badge ${dark ? "glass-dark" : "glass-light"} ${href ? "transition-transform hover:-translate-y-px" : ""}`;
  return href ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <span className={cls}>{inner}</span>
  );
}

export function Chip({ children, active, href, onClick, external }: { children: ReactNode; active?: boolean; href?: string; onClick?: () => void; external?: boolean }) {
  const cls = `chip ${active ? "chip-on" : "chip-off"}`;
  if (href)
    return external ? (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  if (onClick)
    return (
      <button type="button" className={cls} onClick={onClick} aria-pressed={!!active}>
        {children}
      </button>
    );
  return <span className={cls}>{children}</span>;
}

export function SoloTeam({ team, dark, labels }: { team: boolean; dark?: boolean; labels: { solo: string; team: string } }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-[5px] text-xs font-semibold ${dark ? "bg-blush text-night" : "bg-soft text-tx"}`}>
      <Icon name={team ? "users" : "user"} size={13} />
      {team ? labels.team : labels.solo}
    </span>
  );
}

export function Arrow({ dark }: { dark?: boolean }) {
  return (
    <span className={`inline-flex shrink-0 rounded-full p-2.5 transition-transform group-hover:rotate-45 ${dark ? "bg-blush text-night" : "bg-btn text-onBtn"}`} aria-hidden="true">
      <Icon name="ne" size={18} />
    </span>
  );
}

export function SecHead({ title, sub, center, dark }: { title: string; sub?: string; center?: boolean; dark?: boolean }) {
  return (
    <div className={`flex w-full flex-col gap-3 ${center ? "items-center text-center" : ""}`}>
      <h2 className={`t-h2 mix ${dark ? "text-blush50" : ""}`}>
        <Mix text={title} />
      </h2>
      {sub && <p className={`text-[15px] ${dark ? "text-mutedDark" : "text-mu"}`}>{sub}</p>}
    </div>
  );
}

/** Petite note de comportement (comme les ✎ du prototype) : visible seulement pour les lecteurs d'écran. */
export function Halo() {
  return (
    <>
      <span className="halo halo-a" aria-hidden="true" />
      <span className="halo halo-b" aria-hidden="true" />
    </>
  );
}
