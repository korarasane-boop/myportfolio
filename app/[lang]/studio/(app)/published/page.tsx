import { Icon } from "@/components/Icon";
import { Btn, Mix } from "@/components/ui";

export default function Published() {
  return (
    <div className="card-flat flex flex-col items-center gap-4 rounded-[28px] p-7 text-center lg:p-12">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-soft text-ac">
        <Icon name="check" size={28} />
      </span>
      <h1 className="mix text-[26px] font-bold tracking-tight lg:text-[34px]">
        <Mix text="Published. Your site is *up to date*." />
      </h1>
      <p className="text-[15px] text-mu">TruEats now appears in Projects and in “What I’ve built”. Visitors see it within a minute.</p>
      <div className="flex flex-wrap justify-center gap-2.5">
        <Btn href="/projects/projet-2" kind="ink" icon="ne" sm>
          See it on the site
        </Btn>
        <Btn href="/studio/edit" kind="glassL" sm>
          Undo
        </Btn>
        <Btn href="/studio/overview" kind="link">
          Back to overview
        </Btn>
      </div>
    </div>
  );
}
