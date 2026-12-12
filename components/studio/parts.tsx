import type { ReactNode } from "react";
import { Mix } from "../ui";

export const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`card-flat flex flex-col gap-3.5 rounded-[22px] p-[18px] lg:p-[22px] ${className}`}>{children}</div>
);

export function Head({ title, sub, right }: { title: string; sub?: string; right?: ReactNode }) {
  return (
    <div className="flex flex-col justify-between gap-3.5 lg:flex-row lg:items-center">
      <div className="flex flex-col gap-1.5">
        <h1 className="mix text-[28px] font-bold tracking-tight lg:text-4xl">
          <Mix text={title} />
        </h1>
        {sub && <p className="text-sm text-mu">{sub}</p>}
      </div>
      {right}
    </div>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="sr-only">{children}</p>;
}
