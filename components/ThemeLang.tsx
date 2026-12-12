"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { locales, switchLocale, type Locale } from "@/lib/i18n";
import { Icon } from "./Icon";

// ---------------------------------------------------------------- Thème
type Theme = "light" | "dark";
const listeners = new Set<() => void>();
function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}
export function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem("theme", t);
  } catch {}
  listeners.forEach((l) => l());
}
export function useTheme(): Theme {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    getTheme,
    () => "light",
  );
}

/** Script lancé avant l'affichage : applique le thème choisi (ou celui du système) sans flash. */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`;

export function ThemeToggle({ labels }: { labels: { theme: string; light: string; dark: string } }) {
  const theme = useTheme();
  return (
    <div role="group" aria-label={labels.theme} className="glass-dark inline-flex items-center gap-0.5 rounded-full p-[3px]">
      {(["light", "dark"] as const).map((m) => {
        const on = theme === m;
        return (
          <button
            key={m}
            type="button"
            onClick={() => setTheme(m)}
            aria-pressed={on}
            aria-label={m === "light" ? labels.light : labels.dark}
            className={`inline-flex rounded-full p-1.5 transition-colors duration-300 ${on ? "bg-blush text-night" : "text-mutedDark hover:text-blush50"}`}
          >
            <Icon name={m === "light" ? "sun" : "moon"} size={15} />
          </button>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------- Langue
export function LangSwitch({ lang, label, big }: { lang: Locale; label: string; big?: boolean }) {
  const pathname = usePathname() || "/";
  if (big)
    return (
      <nav aria-label={label} className="flex items-center gap-2">
        {locales.map((l) => (
          <Link
            key={l}
            href={switchLocale(pathname, l)}
            hrefLang={l}
            aria-current={l === lang ? "true" : undefined}
            className={`rounded-full px-4 py-[9px] text-[13px] font-semibold ${l === lang ? "bg-blush text-night" : "glass-dark text-blush50"}`}
          >
            {l.toUpperCase()}
          </Link>
        ))}
      </nav>
    );
  return (
    <nav aria-label={label} className="glass-dark inline-flex items-center gap-[7px] rounded-full px-[11px] py-2 text-xs">
      {locales.map((l, i) => (
        <span key={l} className="inline-flex items-center gap-[7px]">
          {i > 0 && <span className="h-[11px] w-px bg-blush50/35" aria-hidden="true" />}
          <Link
            href={switchLocale(pathname, l)}
            hrefLang={l}
            aria-current={l === lang ? "true" : undefined}
            className={l === lang ? "font-bold text-blush50" : "font-medium text-mutedDark hover:text-blush50"}
          >
            {l.toUpperCase()}
          </Link>
        </span>
      ))}
    </nav>
  );
}
