import { notFound } from "next/navigation";
import { Filtered } from "@/components/Filtered";
import { Top } from "@/components/Layout";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectTabs } from "@/components/Tabs";
import { Mix } from "@/components/ui";
import { projects } from "@/content/site";
import { hasLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang);
  return pageMeta(lang, "/projects", t.meta.projects, t.meta.projectsDesc);
}

export default async function Projects({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getMessages(lang);
  const p = t.projects;
  return (
    <>
      <Top className="lg:!pb-16 !pb-9">
        <div className="h-2 lg:h-6" />
        <h1 className="t-h1p mix">
          <Mix text={p.title} />
        </h1>
        <p className="t-lg text-mutedDark">{p.lead}</p>
        <ProjectTabs lang={lang} lab={false} labels={p} />
      </Top>
      <section className="sec bg-bg !pt-8 lg:!pt-14">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 lg:gap-7">
          <Filtered filters={p.filters} values={["", "Web", "Mobile", "UI/UX", "AI motion"]} keys={projects.map((x) => x.category)} empty={p.empty} className="grid gap-5 lg:grid-cols-2 lg:gap-6">
            {projects.map((x) => (
              <ProjectCard key={x.slug} p={x} lang={lang} labels={p} />
            ))}
          </Filtered>
        </div>
      </section>
    </>
  );
}
