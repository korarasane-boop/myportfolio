"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "../Icon";

export const NAV: [string, string, string][] = [
  ["grid", "Overview", "/studio/overview"],
  ["file", "Edit content", "/studio/edit"],
  ["mail", "Messages", "/studio/messages"],
  ["globe", "View site ↗", "/"],
];

function active(path: string, to: string) {
  if (to === "/studio/edit") return path.includes("/studio/edit") || path.includes("/studio/published");
  return path.includes(to) && to !== "/";
}

export function SideNav() {
  const path = usePathname() || "";
  return (
    <>
      {NAV.map(([ic, l, to]) => {
        const on = active(path, to);
        return (
          <Link key={l} href={to} aria-current={on ? "page" : undefined} className={`flex items-center gap-2.5 rounded-[14px] px-3.5 py-3 text-sm font-semibold transition-colors ${on ? "bg-blush text-night" : "text-blush50 hover:bg-blush/10"}`}>
            <Icon name={ic} size={18} />
            {l}
          </Link>
        );
      })}
    </>
  );
}

export function TabBar() {
  const path = usePathname() || "";
  return (
    <nav className="glass-bar fixed inset-x-0 bottom-0 z-30 flex justify-between px-3 pb-[26px] pt-2.5 lg:hidden" aria-label="Studio">
      {NAV.map(([ic, l, to]) => {
        const on = active(path, to);
        return (
          <Link key={l} href={to} aria-current={on ? "page" : undefined} className={`flex w-20 flex-col items-center gap-1 text-[11px] font-medium ${on ? "text-blush" : "text-mutedDark"}`}>
            <Icon name={ic} size={20} />
            {l.replace(" ↗", "")}
          </Link>
        );
      })}
    </nav>
  );
}
