import { Top } from "./Layout";
import { Mix } from "./ui";

export function LegalPage({ title, blocks }: { title: string; blocks: [string, string][] }) {
  return (
    <>
      <Top className="!pb-9 lg:!pb-16">
        <div className="h-2 lg:h-6" />
        <h1 className="t-h1p mix">
          <Mix text={title} />
        </h1>
      </Top>
      <section className="sec bg-bg">
        <div className="mx-auto flex max-w-[680px] flex-col gap-8">
          {blocks.map(([h, p]) => (
            <div key={h} className="flex flex-col gap-2">
              <h2 className="text-xl font-bold">{h}</h2>
              <p className="whitespace-pre-line text-mu">{p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
