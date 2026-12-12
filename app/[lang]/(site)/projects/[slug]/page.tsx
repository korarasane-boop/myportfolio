import Link from "next/link";
import { notFound } from "next/navigation";
import { BrowserCard, FakeSite } from "@/components/FakeSite";
import { Icon } from "@/components/Icon";
import { Top } from "@/components/Layout";
import { MotionVideo } from "@/components/MotionVideo";
import { Btn, Chip, Mix } from "@/components/ui";
import { projects } from "@/content/site";
import { SITE_URL, hasLocale, href, locales } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { jsonLd, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!hasLocale(lang) || !p) return {};
  return pageMeta(lang, `/projects/${slug}`, `${p.title} — Rasane KORA`, p.summary);
}

export default async function ProjectDetail({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = projects[idx];
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const t = getMessages(lang);
  const d = t.detail;
  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    dateCreated: String(p.year),
    keywords: p.tools.join(", "),
    url: SITE_URL + href(lang, `/projects/${slug}`),
    author: { "@id": `${SITE_URL}/#person` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <Top className="!pb-12 lg:!pb-24">
        <Link href={href(lang, "/projects")} className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-blush">
          <Icon name="left" size={16} />
          {d.back}
        </Link>
        <h1 className="t-h1p mix">
          <Mix text={p.title} />
        </h1>
        <p className="t-lg text-mutedDark">{p.summary}</p>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3.5 py-2 text-sm font-semibold text-night">
            <Icon name={p.team ? "users" : "user"} size={16} />
            {p.team ? d.teamProject : d.soloProject}
          </span>
          {[`${d.role} · {{Front-end dev}}`, "{{3 months}}", String(p.year), p.tools.join(" · ")].map((l) => (
            <Chip key={l}>{l}</Chip>
          ))}
        </div>
        <MotionVideo label={d.motion} line={d.motionLine} play={t.home.playSound} pause={t.home.pause} />
        <div className="flex gap-2.5">
          <Btn href="#" kind="blush">
            {d.live}
          </Btn>
          <Btn href="#" kind="glass" icon="code">
            {d.code}
          </Btn>
        </div>
        <BrowserCard i={p.shot} url={p.url} label="Auto-scroll" className="h-[560px] w-full lg:h-[700px]" />
      </Top>

      <section className="sec bg-bg">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-10 lg:gap-14">
          <div className="grid gap-9 lg:grid-cols-3 lg:gap-12">
            {([["problem", "search"], ["solution", "spark"], ["learned", "book"]] as const).map(([k, ic]) => (
              <div key={k} className="flex flex-col gap-3.5">
                <span className="ico self-start">
                  <Icon name={ic} size={22} />
                </span>
                <h2 className="mix text-[26px] font-bold tracking-tight lg:text-3xl">
                  <Mix text={d[k]} />
                </h2>
                <p className="text-mu">{"{{2 à 4 phrases concrètes, avec un chiffre si possible.}}"}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-5">
            <h2 className="t-h2 mix">
              <Mix text={d.gallery} />
            </h2>
            <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
              {[0, 3, 2, 5].map((s, k) => (
                <div key={k} className={`h-[240px] overflow-hidden rounded-[20px] lg:h-[380px] ${k === 3 ? "hidden lg:block" : ""}`} style={{ containerType: "inline-size" }}>
                  <FakeSite i={s} />
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-[18px] rounded-[28px] bg-soft p-7 lg:items-center lg:p-12">
            <h2 className="mix text-2xl font-bold tracking-tight lg:text-[28px]">
              <Mix text={d.similar} />
            </h2>
            <div>
              <Btn href={href(lang, "/contact")} kind="ink" icon="right">
                {d.contactMe}
              </Btn>
            </div>
          </div>
          <nav className="flex justify-between gap-4" aria-label="Projects">
            <Link href={href(lang, `/projects/${prev.slug}`)} className="inline-flex items-center gap-1.5 text-sm font-semibold hover:text-ac" rel="prev">
              <Icon name="left" size={16} />
              {d.prev}
            </Link>
            <Link href={href(lang, `/projects/${next.slug}`)} className="inline-flex items-center gap-1.5 text-sm font-semibold hover:text-ac" rel="next">
              {d.next}
              <Icon name="right" size={16} />
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}
