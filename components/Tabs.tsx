import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import { Icon } from "./Icon";

/** Onglets Shipped | The lab (en haut des pages Projects et The lab). */
export function ProjectTabs({ lang, lab, labels }: { lang: Locale; lab: boolean; labels: { shipped: string; lab: string } }) {
  const tabs: [string, string, string, boolean][] = [
    [labels.shipped, "check", "/projects", !lab],
    [labels.lab, "flask", "/lab", lab],
  ];
  return (
    <nav aria-label="Projects" className="glass-dark inline-flex gap-1 self-start rounded-full p-1">
      {tabs.map(([l, ic, to, on]) => (
        <Link
          key={to}
          href={href(lang, to)}
          aria-current={on ? "page" : undefined}
          className={`inline-flex items-center gap-[7px] rounded-full px-[18px] py-2.5 text-sm font-semibold transition-colors ${on ? "bg-blush text-night" : "text-blush50 hover:bg-blush/10"}`}
        >
          <Icon name={ic} size={15} />
          {l}
        </Link>
      ))}
    </nav>
  );
}
