import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Top } from "@/components/Layout";
import { Badge, Btn, Chip, Mix } from "@/components/ui";
import { hasLocale, href } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/ai-engineer">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang);
  return pageMeta(lang, "/ai-engineer", t.meta.ai, t.meta.aiDesc);
}

export default async function AiEngineer({ params }: PageProps<"/[lang]/ai-engineer">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const a = getMessages(lang).ai;
  return (
    <>
      <Top className="!pb-12 lg:!pb-24">
        <div className="h-2 lg:h-6" />
        <div>
          <Badge icon="spark">{a.badge}</Badge>
        </div>
        <h1 className="t-h1p mix">
          <Mix text={a.title} />
        </h1>
        <p className="t-lg text-mutedDark">{a.lead}</p>
      </Top>
      <section className="sec bg-bg">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-7 lg:gap-10">
          <div className="grid gap-5 lg:grid-cols-3">
            {a.cards.map(([ic, h, p]) => (
              <div key={h} className="card flex flex-col gap-3 rounded-3xl p-6">
                <span className="ico self-start">
                  <Icon name={ic} size={22} />
                </span>
                <h2 className="text-[22px] font-bold">{h}</h2>
                <p className="text-[15px] text-mu">{p}</p>
              </div>
            ))}
          </div>
          <h2 className="mix text-[26px] font-bold tracking-tight lg:text-3xl">
            <Mix text={a.learning} />
          </h2>
          <div className="flex flex-wrap gap-2">
            {a.learningList.map((l) => (
              <Chip key={l}>{l}</Chip>
            ))}
          </div>
          <h2 className="mix text-[26px] font-bold tracking-tight lg:text-3xl">
            <Mix text={a.next} />
          </h2>
          <ol className="flex flex-col">
            {a.steps.map(([y, l]) => (
              <li key={y} className="flex items-center gap-4 py-3.5">
                <span className="h-3 w-3 rounded-full bg-ac" />
                <span className="font-mono text-sm text-ac">{y}</span>
                <span className="font-semibold">{l}</span>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-2.5">
            <Btn href={href(lang, "/contact")} kind="ink" icon="right">
              {a.hire}
            </Btn>
            <Btn href={href(lang, "/certifications")} kind="glassL" icon="award">
              {a.seeCerts}
            </Btn>
          </div>
        </div>
      </section>
    </>
  );
}
