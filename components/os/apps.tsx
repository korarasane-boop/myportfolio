"use client";
// Contenu des apps (téléphone et fenêtres du bureau), comme dans le prototype v5.
import Link from "next/link";
import { certs, journey, labItems, podcastPlatforms, projects, site } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import type { Messages } from "@/messages/en";
import { FakeSite } from "../FakeSite";
import { Icon } from "../Icon";
import { LabLogo } from "../Logo";
import { Chip, Mix, SoloTeam } from "../ui";

export const ORDER = ["Projects", "The lab", "Podcast", "About", "CV", "Certifications", "Contact"] as const;
export type AppKey = (typeof ORDER)[number];
export const APPS: Record<AppKey, { ic: string; bg: string; fg: string }> = {
  Projects: { ic: "folder", bg: "var(--terra)", fg: "var(--blush50)" },
  "The lab": { ic: "flask", bg: "var(--night)", fg: "var(--blush)" },
  Podcast: { ic: "mic", bg: "var(--ink)", fg: "var(--blush)" },
  About: { ic: "user", bg: "var(--champagne)", fg: "var(--ink)" },
  CV: { ic: "file", bg: "var(--terraDeep)", fg: "var(--blush50)" },
  Certifications: { ic: "award", bg: "var(--blush)", fg: "var(--terra)" },
  Contact: { ic: "mail", bg: "var(--blush50)", fg: "var(--terra)" },
};

export function AppIcon({ k, size = 60, label, onClick, icon }: { k: AppKey | "Home" | "Exit"; size?: number; label?: string; onClick?: () => void; icon?: string }) {
  const a = k === "Home" ? { ic: "home", bg: "#FFFFFF", fg: "var(--terra)" } : k === "Exit" ? { ic: "exit", bg: "var(--night)", fg: "var(--blush)" } : APPS[k];
  return (
    <button type="button" onClick={onClick} className="group flex flex-col items-center gap-1.5" aria-label={label || k}>
      <span
        className="flex items-center justify-center border border-white/12 shadow-[0_6px_14px_rgb(0_0_0/0.18)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95"
        style={{ width: size, height: size, borderRadius: Math.round(size * 0.27), background: a.bg, color: a.fg }}
      >
        <Icon name={icon || a.ic} size={Math.round(size * 0.45)} />
      </span>
      {label && <span className="text-xs font-medium text-ink">{label}</span>}
    </button>
  );
}

function Row({ children, to, end = "ne", icon, thumb, wide, onClick }: { children: React.ReactNode; to?: string; end?: string; icon?: string; thumb?: number; wide?: boolean; onClick?: () => void }) {
  const inner = (
    <>
      {thumb != null ? (
        <span className="shrink-0 overflow-hidden rounded-xl" style={{ width: wide ? 120 : 64, height: wide ? 80 : 48, containerType: "inline-size" }}>
          <FakeSite i={thumb} tall={2} />
        </span>
      ) : icon ? (
        <span className="ico shrink-0 !rounded-[14px] !p-2.5">
          <Icon name={icon} size={20} />
        </span>
      ) : null}
      <span className="flex min-w-0 flex-1 flex-col gap-[3px] text-left">{children}</span>
      {end === "play" ? (
        <span className="rounded-full bg-btn p-2.5 text-onBtn">
          <Icon name="play" size={14} />
        </span>
      ) : (
        <Icon name={end} size={18} className="shrink-0 text-ac" />
      )}
    </>
  );
  const cls = "card-flat flex w-full items-center gap-3 rounded-[18px] p-3 transition-colors hover:border-ac";
  if (onClick)
    return (
      <button type="button" onClick={onClick} className={cls}>
        {inner}
      </button>
    );
  if (to?.startsWith("http") || to?.endsWith(".pdf") || to?.startsWith("mailto"))
    return (
      <a href={to} target={to.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  return to ? (
    <Link href={to} className={cls}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

const H2 = ({ s }: { s: string }) => (
  <h3 className="mix text-[22px] font-bold tracking-tight">
    <Mix text={s} />
  </h3>
);

export function AppContent({ k, lang, t, wide, open }: { k: AppKey; lang: Locale; t: Messages; wide?: boolean; open: (k: AppKey) => void }) {
  const o = t.os;
  const lbl = { solo: t.projects.solo, team: t.projects.team };
  switch (k) {
    case "Projects":
      return (
        <>
          <div className="inline-flex gap-1 self-start rounded-full bg-bg2 p-1">
            <span className="rounded-full bg-btn px-4 py-2 text-[13px] font-semibold text-onBtn">{t.projects.shipped}</span>
            <button type="button" onClick={() => open("The lab")} className="rounded-full px-4 py-2 text-[13px] font-semibold">
              {t.projects.lab}
            </button>
          </div>
          {projects.slice(0, 4).map((p) => (
            <Row key={p.slug} thumb={p.shot} wide={wide} to={href(lang, `/projects/${p.slug}`)}>
              <span className="truncate text-[15px] font-bold">{p.title}</span>
              <span className="flex items-center gap-1.5">
                <SoloTeam team={p.team} labels={lbl} />
                <span className="text-xs text-mu">
                  {p.kind[lang]} · {p.year}
                </span>
              </span>
            </Row>
          ))}
        </>
      );
    case "The lab":
      return (
        <>
          <LabLogo size={26} dark={false} />
          <p className="text-sm text-mu">{o.labText}</p>
          <div className={`grid gap-2.5 ${wide ? "grid-cols-3" : "grid-cols-2"}`}>
            {labItems.slice(0, 6).map((x, i) => (
              <Link
                key={i}
                href={href(lang, "/lab")}
                className="flex flex-col justify-end rounded-2xl p-2"
                style={{ height: i % 3 === 0 ? 160 : 120, background: `linear-gradient(135deg,var(--${x.pal[0]}),var(--${x.pal[1]}))` }}
              >
                <span className="self-start rounded-lg bg-night/55 px-2 py-[5px] text-[11px] font-semibold text-blush50">{x.title}</span>
              </Link>
            ))}
          </div>
        </>
      );
    case "Podcast":
      return (
        <>
          <div className="flex items-center gap-3.5">
            <span className="flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-[20px] text-blush50" style={{ background: "linear-gradient(180deg,var(--terra),var(--champagne))" }}>
              <Icon name="mic" size={36} />
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-[19px] font-bold">{"{{Nom du podcast}}"}</span>
              <span className="text-[13px] text-mu">{o.podText}</span>
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {podcastPlatforms.map((p) => (
              <Chip key={p.name} href={p.url} external>
                {p.name.replace(" ↗", "")}
              </Chip>
            ))}
          </div>
          <H2 s={t.podcast.episodes} />
          <Row icon="mic" end="play" to={href(lang, "/podcast")}>
            <span className="text-[15px] font-bold">{t.podcast.epTitle}</span>
            <span className="text-xs text-mu">Ep. 1 · {"{{24 min}}"}</span>
          </Row>
          <Link href={href(lang, "/podcast")} className="btn btn-link self-start">
            {t.podcast.seeAll} <Icon name="right" size={16} />
          </Link>
        </>
      );
    case "About":
      return (
        <>
          <div className="flex items-center gap-3.5">
            <span className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full font-serif text-[26px] italic text-ink" style={{ background: "linear-gradient(180deg,var(--blush),var(--terra))" }}>
              RK
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[19px] font-bold">Rasane KORA</span>
              <span className="text-[13px] text-mu">{o.aboutRole}</span>
            </span>
          </div>
          <p className="text-sm text-mu">{o.aboutText}</p>
          <H2 s={t.about.journey} />
          {[journey[0], journey[1], journey[2]].map((j, i) => (
            <Row key={i} icon="clock" end="right" to={href(lang, "/about")}>
              <span className="text-[15px] font-bold">{j.title[lang].replace("Bachelor’s in Management Computing · ENEAM", "Bachelor · ENEAM, with honours")}</span>
              <span className="text-xs text-mu">{j.date[lang]}</span>
            </Row>
          ))}
          <Link href={href(lang, "/about")} className="btn btn-link self-start">
            {o.openFull} <Icon name="right" size={16} />
          </Link>
        </>
      );
    case "CV":
      return (
        <>
          <a href={site.cv[lang]} target="_blank" rel="noopener noreferrer" className="flex flex-col gap-2.5 rounded-xl border border-ink/10 bg-white p-5 shadow-[0_16px_36px_rgb(30_20_22/0.12)]">
            <span className="text-lg font-bold text-ink">Rasane KORA</span>
            <span className="text-[11px] text-muted">{o.role}</span>
            {[0.9, 0.7, 0.95, 0.6, 0.85, 0.75, 0.9, 0.5].map((w, i) => (
              <span key={i} className="h-1.5 rounded-[3px] bg-ink/12" style={{ width: `${w * 100}%` }} />
            ))}
          </a>
          <span className="text-xs text-mu">{o.cvFile}</span>
          <div className="flex gap-2">
            <a href={site.cv[lang]} download className="btn btn-ink btn-sm">
              <Icon name="down" size={16} />
              {o.download}
            </a>
            <a href={site.cv[lang === "fr" ? "en" : "fr"]} target="_blank" rel="noopener noreferrer" className="btn btn-glassL glass-light btn-sm">
              <Icon name="globe" size={16} />
              {lang === "fr" ? o.versionEn : o.versionFr}
            </a>
          </div>
        </>
      );
    case "Certifications":
      return (
        <>
          <p className="text-sm text-mu">{o.certsText}</p>
          {certs.slice(0, 4).map((c) => (
            <Row key={c.id} icon="award" to={c.file}>
              <span className="text-[15px] font-bold">{c.title[lang]}</span>
              <span className="text-xs text-mu">{c.org[lang]} · 2026</span>
            </Row>
          ))}
          <Link href={href(lang, "/certifications")} className="btn btn-link self-start">
            {t.home.allCerts} <Icon name="right" size={16} />
          </Link>
        </>
      );
    case "Contact":
      return (
        <>
          <span className="inline-flex items-center gap-2 self-start rounded-full bg-soft px-3.5 py-2 text-[13px] font-semibold">
            <Icon name="clock" size={16} className="text-ac" />
            {t.contact.reply}
          </span>
          <Row icon="mail" end="right" to={`mailto:${site.email}`}>
            <span className="text-[15px] font-bold">{site.email}</span>
            <span className="text-xs text-mu">Email</span>
          </Row>
          <Row icon="in" to={site.links.linkedin}>
            <span className="text-[15px] font-bold">LinkedIn</span>
            <span className="text-xs text-mu">Rasane KORA</span>
          </Row>
          <div className="card-flat flex flex-col gap-2.5 rounded-[18px] p-3.5">
            <span className="text-[13px] font-medium">{t.contact.subject.replace(" *", "")}</span>
            <div className="flex flex-wrap gap-1.5">
              {t.contact.subjects.map((s, i) => (
                <Chip key={s} active={i === 1}>
                  {s}
                </Chip>
              ))}
            </div>
            <span className="h-20 rounded-xl border border-line bg-bg p-3 text-sm text-mu">{lang === "fr" ? "Ton message…" : "Your message…"}</span>
            <Link href={href(lang, "/contact")} className="btn btn-ink btn-sm w-full">
              <Icon name="right" size={16} />
              {t.contact.send}
            </Link>
          </div>
        </>
      );
  }
}
