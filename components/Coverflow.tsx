"use client";
// « What I've built » : coverflow comme le premier prototype. Carte centrale avec l'écran
// du projet qui défile tout seul, voisines plus petites et transparentes, flèches et points.
import Link from "next/link";
import { useRef, useState } from "react";
import type { Project } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { BrowserCard } from "./FakeSite";
import { Icon } from "./Icon";
import { SoloTeam } from "./ui";

export function Coverflow({ items, lang, labels }: { items: Project[]; lang: Locale; labels: { solo: string; team: string; prev: string; next: string; open: string; auto: string } }) {
  const [i, setI] = useState(0);
  const n = items.length;
  const go = (d: number) => setI((x) => (x + d + n) % n);
  const touch = useRef<number | null>(null);
  const p = items[i];

  return (
    <div className="flex w-full flex-col items-center gap-7 lg:gap-10">
      <div
        className="relative h-[440px] w-full overflow-hidden lg:h-[520px]"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current == null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
      >
        {items.map((it, k) => {
          let d = k - i;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const vis = Math.abs(d) <= 1;
          const center = d === 0;
          return (
            <Link
              key={it.slug}
              href={href(lang, `/projects/${it.slug}`)}
              tabIndex={center ? 0 : -1}
              aria-hidden={!center}
              aria-label={`${labels.open} : ${it.title}`}
              onClick={(e) => {
                if (!center) {
                  e.preventDefault();
                  go(d);
                }
              }}
              className="absolute left-1/2 top-5 block h-[380px] w-[270px] lg:h-[460px] lg:w-[640px]"
              style={{
                transform: `translateX(calc(-50% + ${d * 62}%)) scale(${center ? 1 : 0.8})`,
                opacity: vis ? (center ? 1 : 0.55) : 0,
                zIndex: center ? 2 : 1,
                pointerEvents: vis ? "auto" : "none",
                transition: "transform .6s cubic-bezier(.22,1,.36,1), opacity .6s",
              }}
            >
              <BrowserCard i={it.shot} url={it.url} label={center ? labels.auto : undefined} className="h-full w-full" />
            </Link>
          );
        })}
      </div>
      <div className="flex flex-col items-center gap-1 text-center" aria-live="polite">
        <h3 className="t-h3 font-bold">{p.title}</h3>
        <div className="flex items-center gap-2">
          <SoloTeam team={p.team} labels={labels} />
          <span className="text-[13px] text-mu">{p.tools.join(" · ")}</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button type="button" onClick={() => go(-1)} aria-label={labels.prev} className="rounded-full bg-btn p-3 text-onBtn transition-transform hover:scale-105">
          <Icon name="left" size={18} />
        </button>
        <div className="flex items-center gap-1.5">
          {items.map((it, k) => (
            <button
              key={it.slug}
              type="button"
              aria-label={`${k + 1} / ${n}`}
              aria-current={k === i}
              onClick={() => setI(k)}
              className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-[22px] bg-tx" : "w-1.5 bg-line"}`}
            />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label={labels.next} className="rounded-full bg-btn p-3 text-onBtn transition-transform hover:scale-105">
          <Icon name="right" size={18} />
        </button>
      </div>
    </div>
  );
}
