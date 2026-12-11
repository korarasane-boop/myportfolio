import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Top } from "@/components/Layout";
import { SwapWord } from "@/components/SwapWord";
import { Badge, Btn, Chip, Mix } from "@/components/ui";
import { B2_CERT, certs, engagement, journey, languages, site, skills } from "@/content/site";
import { hasLocale, href } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang);
  return pageMeta(lang, "/about", t.meta.about, t.meta.aboutDesc);
}

const H3 = "mix text-[28px] font-bold tracking-tight lg:text-[32px]";

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const a = getMessages(lang).about;
  return (
    <>
      <Top className="!pb-12 lg:!pb-24">
        <div className="flex flex-col items-center gap-6 pt-2 lg:flex-row lg:gap-[72px] lg:pt-8">
          <div
            className="flex h-[400px] w-full max-w-[350px] shrink-0 items-center justify-center rounded-[32px] shadow-[0_30px_60px_rgb(0_0_0/0.3)] lg:h-[560px] lg:w-[460px] lg:max-w-none"
            style={{ background: "linear-gradient(180deg,var(--blush),var(--terra))" }}
          >
            <span className="font-serif text-[32px] italic text-ink">{a.photo}</span>
          </div>
          <div className="flex flex-col gap-5">
            <div>
              <Badge>{a.badge}</Badge>
            </div>
            <h1 className="t-h1 mix">
              <Mix text={a.title} />
            </h1>
            <p className="text-lg leading-relaxed text-blush50 lg:text-xl">
              {a.bioA} <SwapWord words={a.swap} /> {a.bioB}
            </p>
            <p className="text-base text-mutedDark lg:text-lg">{a.bio2}</p>
            <div>
              <Btn href={site.cv[lang]} kind="blush" icon="file">
                {a.cv}
              </Btn>
            </div>
          </div>
        </div>
      </Top>

      <section className="sec bg-bg">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 lg:gap-7">
          <h2 className="t-h2 mix">
            <Mix text={a.journey} />
          </h2>
          <ol className="grid gap-5 lg:grid-cols-2">
            {journey.map((j) => (
              <li key={j.title.en} className="card flex flex-col gap-2.5 rounded-3xl p-6">
                <span className="text-[13px] font-semibold tracking-[.04em] text-ac">{j.date[lang]}</span>
                <h3 className="text-[19px] font-bold">{j.title[lang]}</h3>
                <p className="text-[15px] text-mu">{j.text[lang]}</p>
              </li>
            ))}
          </ol>

          <div className="flex flex-col gap-4 pt-5 lg:pt-8">
            <h2 className={H3}>
              <Mix text={a.certs} />
            </h2>
            <div className="flex flex-wrap gap-3">
              {certs.slice(0, 3).map((c) => (
                <a key={c.id} href={c.file} target="_blank" rel="noopener noreferrer" className="card-flat inline-flex items-center gap-2 rounded-full px-3.5 py-2.5 text-sm font-medium hover:border-ac">
                  <Icon name="award" size={16} className="text-ac" />
                  {c.title[lang]}
                </a>
              ))}
            </div>
            <div>
              <Btn href={href(lang, "/certifications")} kind="link">
                {a.seeAllCerts}
              </Btn>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-5 lg:pt-8">
            <h2 className={H3}>
              <Mix text={a.skills} />
            </h2>
            <ul className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <li key={s}>
                  <Chip>{s}</Chip>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4 pt-5 lg:pt-8">
            <h2 className={H3}>
              <Mix text={a.engagement} />
            </h2>
            <ul className="grid gap-4 lg:grid-cols-3">
              {engagement.map((e) => (
                <li key={e.date} className="flex flex-col gap-2 rounded-3xl bg-soft p-[22px]">
                  <span className="text-[13px] font-semibold text-ac">{e.date}</span>
                  <h3 className="text-[17px] font-bold">{e.title[lang]}</h3>
                  <p className="text-sm text-mu">{e.org[lang]}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4 pt-5 lg:pt-8">
            <h2 className={H3}>
              <Mix text={a.languages} />
            </h2>
            <ul className="grid gap-3 lg:grid-cols-3">
              {languages.map((l) => (
                <li key={l.name.en} className="card-flat flex flex-col gap-2.5 rounded-[20px] p-[18px]">
                  <div className="flex justify-between">
                    <span className="font-bold">{l.name[lang]}</span>
                    <span className="text-[13px] text-mu">{l.level[lang]}</span>
                  </div>
                  <div className="flex gap-1" role="img" aria-label={`${l.n}/5`}>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <span key={i} className={`h-1.5 flex-1 rounded-[3px] ${i < l.n ? "bg-ac" : "bg-line"}`} />
                    ))}
                  </div>
                  {l.cert && (
                    <a href={B2_CERT} target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold text-ac hover:underline">
                      {a.b2}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
