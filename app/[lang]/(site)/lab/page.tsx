import { notFound } from "next/navigation";
import { Filtered } from "@/components/Filtered";
import { Icon } from "@/components/Icon";
import { Top } from "@/components/Layout";
import { LabLogo } from "@/components/Logo";
import { ProjectTabs } from "@/components/Tabs";
import { labItems } from "@/content/site";
import { hasLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/lab">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang);
  return pageMeta(lang, "/lab", t.meta.lab, t.meta.labDesc);
}

const HS = [220, 300, 180, 300, 200, 260, 260, 180, 300];
const TYPE_KEY: Record<string, string> = { "AI motion": "AI motion", Visual: "Visuals", Experiment: "Experiments" };

export default async function Lab({ params }: PageProps<"/[lang]/lab">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getMessages(lang);
  const p = t.projects;
  return (
    <>
      <Top className="lg:!pb-16 !pb-9">
        <div className="h-2 lg:h-6" />
        <span className="lg:hidden">
          <LabLogo size={38} as="h1" />
        </span>
        <span className="hidden lg:block">
          <LabLogo size={72} as="h1" />
        </span>
        <p className="t-lg text-mutedDark">{p.labLead}</p>
        <ProjectTabs lang={lang} lab labels={p} />
      </Top>
      <section className="sec bg-bg !pt-8 lg:!pt-14">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 lg:gap-7">
          <Filtered
            filters={p.labFilters}
            values={["", "AI motion", "Visuals", "Experiments", "Brand"]}
            keys={labItems.map((x) => TYPE_KEY[x.type])}
            empty={p.empty}
            className="columns-2 gap-3 lg:columns-3 lg:gap-5 [&>*]:mb-3 lg:[&>*]:mb-5"
          >
            {labItems.map((x, k) => (
              <figure
                key={k}
                className="group relative flex h-[calc(var(--h)*0.8)] break-inside-avoid lg:h-[calc(var(--h)+60px)] flex-col justify-end overflow-hidden rounded-[20px] p-2.5"
                style={{ ["--h" as string]: `${HS[k]}px`, background: `linear-gradient(135deg, var(--${x.pal[0]}), var(--${x.pal[1]}))` }}
              >
                {x.video && (
                  <span className="absolute left-2.5 top-2.5 inline-flex rounded-full bg-night/50 p-2 text-blush50" aria-label="Video">
                    <Icon name="play" size={14} />
                  </span>
                )}
                <figcaption className="rounded-xl bg-night/60 px-2.5 py-2 backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="block text-xs font-semibold text-blush50 lg:text-sm">{x.title}</span>
                  <span className="text-[11px] text-mutedDark">{x.type}</span>
                </figcaption>
              </figure>
            ))}
          </Filtered>
        </div>
      </section>
    </>
  );
}
