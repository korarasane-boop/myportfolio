import Link from "next/link";
import { notFound } from "next/navigation";
import { Coverflow } from "@/components/Coverflow";
import { Icon } from "@/components/Icon";
import { INTRO_SCRIPT, Intro } from "@/components/Intro";
import { Top } from "@/components/Layout";
import { Badge, Btn, Mix, SecHead } from "@/components/ui";
import { VideoStage } from "@/components/VideoStage";
import { certs, projects } from "@/content/site";
import { hasLocale, href } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getMessages(lang);
  const h = t.home;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <Intro t={t.intro} />

      {/* Hero */}
      <Top center className="!pb-14 lg:!pb-24">
        <div className="h-[18px] lg:h-10" />
        <Badge href={href(lang, "/ai-engineer")} icon="spark">
          {h.badge}
        </Badge>
        <h1 className="t-display mix max-w-[350px] text-blush50 lg:max-w-[1000px]">
          <Mix text={h.title} />
        </h1>
        <p className="t-lg max-w-[340px] text-mutedDark lg:max-w-[640px]">{h.lead}</p>
        <div className="flex flex-col items-center gap-3 pt-1">
          <div className="flex gap-2 lg:gap-3">
            <Btn href={href(lang, "/projects")} kind="blush" icon="right" sm className="lg:!px-6 lg:!py-[15px] lg:!text-[15px]">
              {h.seeWork}
            </Btn>
            <Btn href="#intro-video" kind="glass" icon="play" sm className="lg:!px-6 lg:!py-[15px] lg:!text-[15px]">
              {h.watchIntro}
            </Btn>
          </div>
          <Btn href={href(lang, "/lab")} kind="glass" icon="flask" sm>
            {h.lab}
          </Btn>
        </div>
      </Top>

      {/* Vidéo de présentation (façon cash.app) */}
      <section id="intro-video" className="dk relative overflow-hidden bg-night px-[var(--px)] pb-16 pt-6 lg:pb-[120px] lg:pt-10">
        <span className="halo" style={{ width: 640, height: 640, left: "62%", top: 120, background: "rgb(176 80 62/.3)", filter: "blur(110px)" }} aria-hidden="true" />
        <div className="relative mx-auto flex max-w-[1200px] flex-col items-center gap-6 lg:gap-10">
          <div className="flex w-full flex-col items-center gap-5 lg:flex-row lg:justify-center lg:gap-14">
            <div className="flex w-full flex-col gap-2.5 lg:w-[288px]">
              <h2 className="mix text-[34px] font-bold leading-[1.06] tracking-[-0.025em] text-blush50 lg:text-5xl">
                <Mix text={h.leftTitle} />
              </h2>
              <p className="text-[15px] text-mutedDark lg:text-[17px]">{h.leftText}</p>
            </div>
            <VideoStage placeholder={h.videoPh} fmt={h.videoFmt} playLabel={h.playSound} pauseLabel={h.pause} />
            <div className="flex w-full flex-col items-end gap-2.5 text-right lg:w-[288px] lg:items-start lg:text-left">
              <h2 className="mix text-[34px] font-bold leading-[1.06] tracking-[-0.025em] text-blush50 lg:text-5xl">
                <Mix text={h.rightTitle} />
              </h2>
              <p className="text-[15px] text-mutedDark lg:text-[17px]">{h.rightText}</p>
            </div>
          </div>
          <p className="text-center text-sm text-mutedDark">{h.videoCaption}</p>
        </div>
      </section>

      {/* What I've built */}
      <section className="sec relative bg-bg !px-0">
        <span className="halo" style={{ width: 400, height: 400, left: "65%", top: 80, background: "var(--halo)", opacity: 0.5, filter: "blur(90px)" }} aria-hidden="true" />
        <div className="relative flex flex-col items-center gap-7 lg:gap-10">
          <div className="px-[var(--px)]">
            <SecHead title={h.builtTitle} sub={h.builtSub} center />
          </div>
          <Coverflow
            items={projects}
            lang={lang}
            labels={{ solo: t.projects.solo, team: t.projects.team, prev: h.prev, next: h.next, open: t.projects.open, auto: "Auto-scroll" }}
          />
          <Btn href={href(lang, "/projects")} kind="link">
            {h.allProjects}
          </Btn>
        </div>
      </section>

      {/* Certifications */}
      <section className="sec bg-bg2">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 lg:gap-8">
          <SecHead title={h.certTitle} sub={h.certSub} />
          <div className="no-scrollbar -mx-[var(--px)] flex gap-4 overflow-x-auto px-[var(--px)] pb-2 lg:mx-0 lg:px-0">
            {certs.slice(0, 4).map((c) => (
              <a
                key={c.id}
                href={c.file}
                target="_blank"
                rel="noopener noreferrer"
                className="card flex w-[250px] shrink-0 flex-col gap-3.5 rounded-3xl p-5 transition-transform hover:-translate-y-1 lg:w-[282px]"
              >
                <span className="ico self-start">
                  <Icon name="award" size={22} />
                </span>
                <span className="text-lg font-bold leading-snug">{c.title[lang]}</span>
                <span className="text-[13px] text-mu">{c.org[lang]} · 2026</span>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ac">
                  {h.verify} <Icon name="ne" size={14} />
                </span>
              </a>
            ))}
          </div>
          <Btn href={href(lang, "/certifications")} kind="link">
            {h.allCerts}
          </Btn>
        </div>
      </section>

      {/* Podcast */}
      <section className="dk sec relative" style={{ background: "linear-gradient(180deg,var(--night),var(--cocoa))" }}>
        <span className="halo" style={{ width: 420, height: 420, left: "70%", top: -100, background: "rgb(247 214 207/.2)", filter: "blur(100px)" }} aria-hidden="true" />
        <div className="relative mx-auto flex max-w-[1200px] flex-col gap-6 lg:gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="t-h2 mix text-blush50">
              <Mix text={h.podTitle} />
            </h2>
            <p className="text-[15px] text-mutedDark">{h.podSub}</p>
          </div>
          <Link href={href(lang, "/podcast")} className="glass-dark group flex flex-col gap-4 rounded-[28px] p-4 lg:flex-row lg:items-center lg:gap-7 lg:p-5">
            <span className="flex h-[200px] w-full items-center justify-center rounded-[20px] lg:h-[150px] lg:w-[150px] lg:shrink-0" style={{ background: "linear-gradient(180deg,var(--terra),var(--champagne))" }}>
              <Icon name="mic" size={44} className="text-blush50" />
            </span>
            <span className="flex flex-1 flex-col gap-2">
              <span className="label text-[11px] tracking-[.14em] text-mutedDark">{h.latest}</span>
              <span className="text-xl font-bold text-blush50 lg:text-2xl">{h.epTitle}</span>
              <span className="text-sm text-mutedDark">{h.epSummary}</span>
            </span>
            <span className="inline-flex self-start rounded-full bg-blush p-3.5 text-night transition-transform group-hover:scale-105 lg:self-center" aria-hidden="true">
              <Icon name="play" size={20} />
            </span>
          </Link>
          <div>
            <Btn href={href(lang, "/podcast")} kind="glass" icon="right" sm>
              {h.allEpisodes}
            </Btn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-bg px-[var(--px)] py-16 lg:py-[120px]">
        <div
          className="on-light mx-auto flex max-w-[1200px] flex-col items-center gap-6 rounded-[36px] border border-ink/6 px-6 py-12 text-center lg:px-10 lg:py-[88px]"
          style={{ background: "linear-gradient(90deg,var(--blush50),var(--blush) 60%,var(--rose))" }}
        >
          <h2 className="t-h1 mix max-w-[300px] text-ink lg:max-w-[700px]">
            <Mix text={h.ctaTitle} />
          </h2>
          <Link href={href(lang, "/contact")} className="btn bg-ink text-blush50">
            <Icon name="right" size={18} />
            {h.ctaBtn}
          </Link>
        </div>
      </section>
    </>
  );
}
