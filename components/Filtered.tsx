"use client";
import { useState, type ReactNode } from "react";
import { Chip } from "./ui";

/** Filtres en pilules + grille. `keys[i]` = catégorie de l'élément i ; le 1er filtre = tout. */
export function Filtered({ filters, values, keys, children, empty, className }: { filters: string[]; values: string[]; keys: string[]; children: ReactNode[]; empty: string; className: string }) {
  const [f, setF] = useState(0);
  const shown = children.filter((_, i) => f === 0 || keys[i] === values[f]);
  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filters">
        {filters.map((l, i) => (
          <Chip key={l} active={i === f} onClick={() => setF(i)}>
            {l}
          </Chip>
        ))}
      </div>
      {shown.length ? <div className={className}>{shown}</div> : <p className="py-10 text-center text-mu">{empty}</p>}
    </>
  );
}
