import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Top } from "@/components/Layout";
import { SentDetails } from "@/components/SentDetails";
import { Btn, Mix } from "@/components/ui";
import { hasLocale, href } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact/sent">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getMessages(lang);
  return { ...pageMeta(lang, "/contact/sent", t.meta.sent, t.meta.contactDesc), robots: { index: false } };
}

export default async function Sent({ params }: PageProps<"/[lang]/contact/sent">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getMessages(lang).contact;
  return (
    <>
      <Top className="!pb-2 lg:!pb-4">
        <span />
      </Top>
      <section className="sec relative bg-bg !pb-20 !pt-16 lg:!pb-[140px] lg:!pt-[120px]">
        <span className="halo" style={{ width: 360, height: 360, left: "50%", top: 40, transform: "translateX(-50%)", background: "var(--halo)", opacity: 0.6 }} aria-hidden="true" />
        <div className="relative mx-auto flex max-w-[1200px] flex-col items-center gap-[22px]">
          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-btn text-onBtn shadow-[0_30px_60px_rgb(30_20_22/0.22)]">
            <Icon name="check" size={44} />
          </span>
          <h1 className="t-h1p mix text-center">
            <Mix text={c.sentTitle} />
          </h1>
          <SentDetails t={c} />
          <div className="flex flex-wrap justify-center gap-2.5">
            <Btn href={href(lang, "/")} kind="ink" icon="home">
              {c.backHome}
            </Btn>
            <Btn href={href(lang, "/projects")} kind="glassL" icon="right">
              {c.seeWork}
            </Btn>
          </div>
        </div>
      </section>
    </>
  );
}
