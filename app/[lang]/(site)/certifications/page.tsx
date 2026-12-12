import Link from "next/link";
import { notFound } from "next/navigation";
import { Filtered } from "@/components/Filtered";
import { Icon } from "@/components/Icon";
import { Top } from "@/components/Layout";
import { Mix } from "@/components/ui";
import { certs } from "@/content/site";
import { SITE_URL, hasLocale, href } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { jsonLd, pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/certifications">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang);
  return pageMeta(lang, "/certifications", t.meta.certs, t.meta.certsDesc);
}

export default async function Certifications({ params }: PageProps<"/[lang]/certifications">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getMessages(lang).certs;
  const ld = certs.map((x) => ({
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalCredential",
    name: x.title.en,
    recognizedBy: { "@type": "Organization", name: x.org.en },
    url: SITE_URL + x.file,
  }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <Top className="!pb-9 lg:!pb-16">
        <div className="h-2 lg:h-6" />
        <Link href={href(lang, "/about")} className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-blush">
          <Icon name="left" size={16} />
          {c.back}
        </Link>
        <h1 className="t-h1p mix">
          <Mix text={c.title} />
        </h1>
        <p className="t-lg text-mutedDark">{c.lead}</p>
      </Top>
      <section className="sec bg-bg !pt-8 lg:!pt-14">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 lg:gap-7">
          <Filtered filters={c.filters} values={["", "AI", "Python", "Languages"]} keys={certs.map((x) => x.cat)} empty="" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {certs.map((x) => (
              <article key={x.id} className="card flex flex-col gap-3.5 rounded-3xl p-[22px]">
                <div className="flex items-center justify-between">
                  <span className="ico">
                    <Icon name="award" size={24} />
                  </span>
                  <span className="rounded-full bg-bg2 px-2.5 py-[5px] text-xs font-medium">{c.filters[["", "AI", "Python", "Languages"].indexOf(x.cat)]}</span>
                </div>
                <h2 className="text-xl font-bold leading-snug">{x.title[lang]}</h2>
                <p className="text-sm text-mu">
                  {x.org[lang]} · {x.date[lang]}
                </p>
                <hr className="border-line" />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-mu">{x.id}</span>
                  <a href={x.file} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ac hover:underline">
                    {c.verify} <Icon name="ne" size={16} />
                  </a>
                </div>
              </article>
            ))}
          </Filtered>
        </div>
      </section>
    </>
  );
}
