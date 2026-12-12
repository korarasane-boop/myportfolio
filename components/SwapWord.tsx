"use client";
import { useEffect, useState } from "react";

/** « web » ⇄ « mobile » : le mot glisse vers le haut et change, en boucle (2,5 s). */
export function SwapWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % words.length), 2500);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <span className="swap" aria-label={words.join(" / ")}>
      {words.map((w, k) => (
        <span key={w} aria-hidden="true" data-on={k === i ? "true" : k === (i - 1 + words.length) % words.length ? "past" : "false"}>
          {w}
        </span>
      ))}
    </span>
  );
}
