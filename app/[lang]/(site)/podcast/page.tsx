import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Top } from "@/components/Layout";
import { Badge, Btn, Chip, Mix } from "@/components/ui";
import { favorites, podcastPlatforms } from "@/content/site";
import { hasLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/podcast">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang);
  return pageMeta(lang, "/podcast", t.meta.podcast, t.meta.podcastDesc);
}

export default async function Podcast({ params }: PageProps<"/[lang]/podcast">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const p = getMessages(lang).podcast;
  return (
    <>
      <Top className="!pb-11 lg:!pb-[88px]">
        <div className="flex flex-col gap-[22px] pt-2 lg:flex-row lg:items-center lg:gap-16 lg:pt-8">
          <div
            className="flex h-[220px] w-[220px] shrink-0 flex-col items-center justify-center gap-2.5 rounded-[32px] shadow-[0_30px_60px_rgb(0_0_0/0.3)] lg:h-[380px] lg:w-[380px]"
            style={{ background: "linear-gradient(180deg,var(--terra),var(--champagne))" }}
          >
            <Icon name="mic" size={64} className="text-blush50 lg:h-24 lg:w-24" />
            <span className="font-serif text-base italic text-blush50 lg:text-[22px]">{p.cover}</span>
          </div>
          <div className="flex flex-col gap-[18px]">
            <div>
              <Badge>{p.badge}</Badge>
            </div>
            <h1 className="t-h1p mix">
              <Mix text={p.title} />
            </h1>
            <p className="t-lg text-mutedDark">{p.lead}</p>
            <div className="flex flex-wrap gap-2">
              {podcastPlatforms.map((x) => (
                <Chip key={x.name} href={x.url} external>
                  {x.name}
                </Chip>
              ))}
            </div>
          </div>
        </div>
      </Top>
      <section className="sec bg-bg !pb-28 lg:!pb-36">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-7 lg:gap-10">
          <h2 className="t-h2 mix">
            <Mix text={p.concept} />
          </h2>
          <div className="grid gap-5 lg:grid-cols-3">
            {p.concepts.map(([ic, h, txt, soon]) => (
              <div key={h} className="card flex flex-col gap-3 rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <span className="ico">
                    <Icon name={ic} size={22} />
                  </span>
                  {soon && <span className="rounded-full bg-btn px-2.5 py-[5px] text-xs font-semibold text-onBtn">{soon}</span>}
                </div>
                <h3 className="text-xl font-bold">{h}</h3>
                <p className="text-[15px] text-mu">{txt}</p>
              </div>
            ))}
          </div>
          <h2 className="t-h2 mix pt-3 lg:pt-6">
            <Mix text={p.episodes} />
          </h2>
          <article className="card flex items-center gap-4 rounded-3xl p-4">
            <span className="h-[72px] w-[72px] shrink-0 rounded-[18px] lg:h-[120px] lg:w-[120px]" style={{ background: "linear-gradient(180deg,var(--blush),var(--rose))" }} />
            <div className="flex flex-1 flex-col gap-1.5">
              <span className="text-[13px] text-mu">{p.ep}</span>
              <h3 className="text-[17px] font-bold lg:text-[22px]">{p.epTitle}</h3>
              <p className="hidden text-[15px] text-mu lg:block">{p.epGuest}</p>
            </div>
            <button type="button" aria-label={p.play} className="shrink-0 rounded-full bg-btn p-3.5 text-onBtn transition-transform hover:scale-105">
              <Icon name="play" size={18} />
            </button>
          </article>
          <div>
            <Btn href="#" kind="link">
              {p.seeAll}
            </Btn>
          </div>
          <h2 className="t-h2 mix">
            <Mix text={p.love} />
          </h2>
          <ul className="grid gap-4 lg:grid-cols-2">
            {favorites.map((f) => (
              <li key={f.name}>
                <a href={f.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3.5 rounded-[20px] bg-bg2 p-3.5 transition-transform hover:-translate-y-0.5">
                  <span className="h-14 w-14 shrink-0 rounded-[14px]" style={{ background: `linear-gradient(135deg,var(--${f.pal[0]}),var(--${f.pal[1]}))` }} />
                  <span className="flex flex-1 flex-col gap-0.5">
                    <span className="font-bold">{f.name}</span>
                    <span className="text-[13px] text-mu">{p.loveWhy}</span>
                  </span>
                  <Icon name="ne" size={18} className="text-ac" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {/* Lecteur fixé en bas */}
      <div className="dk fixed inset-x-0 bottom-0 z-30 flex items-center gap-3.5 bg-night px-[var(--px)] py-3.5">
        <button type="button" aria-label={p.play} className="rounded-full bg-blush p-2.5 text-night">
          <Icon name="play" size={16} />
        </button>
        <span className="shrink-0 text-sm font-semibold text-blush50">{p.player}</span>
        <span className="h-1 flex-1 rounded-sm bg-blush/20" />
      </div>
    </>
  );
}
