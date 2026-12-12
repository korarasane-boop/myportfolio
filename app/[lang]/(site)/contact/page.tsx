import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { Top } from "@/components/Layout";
import { Badge, Mix } from "@/components/ui";
import { site } from "@/content/site";
import { hasLocale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang);
  return pageMeta(lang, "/contact", t.meta.contact, t.meta.contactDesc);
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getMessages(lang).contact;
  return (
    <>
      <Top className="!pb-2 lg:!pb-4">
        <span />
      </Top>
      <section className="sec bg-bg !pt-10 lg:!pt-20">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 lg:flex-row lg:gap-20">
          <div className="flex flex-1 flex-col gap-5">
            <div>
              <Badge dark={false}>{c.badge}</Badge>
            </div>
            <h1 className="mix text-[44px] font-bold leading-none tracking-[-0.025em] lg:text-[84px]">
              <Mix text={c.title} />
            </h1>
            <p className="t-lg text-mu">{c.lead}</p>
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-soft px-3.5 py-2 text-[13px] font-semibold">
              <Icon name="clock" size={16} className="text-ac" />
              {c.reply}
            </span>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 self-start font-medium text-ac hover:underline">
              <Icon name="mail" size={18} />
              {site.email}
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 self-start font-medium text-ac hover:underline">
              <Icon name="in" size={18} />
              LinkedIn ↗
            </a>
          </div>
          <ContactForm lang={lang} t={c} />
        </div>
      </section>
    </>
  );
}
