import Link from "next/link";
import type { Project } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/i18n";
import { Scroller } from "./FakeSite";
import { Arrow, SoloTeam } from "./ui";

export function ProjectCard({ p, lang, labels, ratio = 0.66 }: { p: Project; lang: Locale; labels: { solo: string; team: string; open: string }; ratio?: number }) {
  return (
    <Link
      href={href(lang, `/projects/${p.slug}`)}
      className="card group flex flex-col rounded-3xl p-2.5 transition-transform duration-300 hover:-translate-y-1"
      aria-label={`${labels.open} : ${p.title}`}
    >
      <Scroller i={p.shot} className="w-full rounded-2xl" style={{ aspectRatio: `1 / ${ratio}` }} />
      <div className="flex flex-col gap-2 px-2.5 pb-2.5 pt-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1.5">
            <h3 className="text-lg font-bold tracking-tight lg:text-[22px]">{p.title}</h3>
            <div className="flex items-center gap-2">
              <SoloTeam team={p.team} labels={labels} />
              <span className="text-[13px] text-mu">
                {p.kind[lang]} · {p.year}
              </span>
            </div>
          </div>
          <Arrow />
        </div>
        <p className="text-sm text-mu">{p.summary}</p>
        <ul className="flex flex-wrap gap-1.5" aria-label="Tools">
          {p.tools.map((t) => (
            <li key={t} className="tool">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
