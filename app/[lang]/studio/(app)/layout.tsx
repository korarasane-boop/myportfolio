import { redirect } from "next/navigation";
import { LogoFull, Mark } from "@/components/Logo";
import { SideNav, TabBar } from "@/components/studio/StudioNav";
import { studioAccess } from "@/lib/server/auth";
import { signOut } from "../actions";

export const dynamic = "force-dynamic";

export default async function StudioLayout({ children }: { children: React.ReactNode }) {
  const access = await studioAccess();
  if (access.mode === "denied") redirect("/studio");
  return (
    <div className="flex min-h-[100dvh] bg-bg">
      {/* Ordinateur : barre latérale */}
      <aside className="dk sticky top-0 hidden h-[100dvh] w-[248px] shrink-0 flex-col gap-1.5 bg-night px-[18px] py-7 lg:flex">
        <div className="flex flex-col gap-1.5 px-1.5 pb-[22px]">
          <LogoFull size={20} />
          <span className="font-mono text-[11px] text-mutedDark">Studio · private</span>
        </div>
        <SideNav />
        <div className="flex-1" />
        <div className="glass-dark flex items-center gap-2.5 rounded-2xl p-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full font-serif text-base italic text-blush50" style={{ background: "linear-gradient(180deg,var(--rose),var(--terra))" }}>
            RK
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-semibold">Rasane</span>
            <form action={signOut}>
              <button className="text-xs text-mutedDark hover:text-blush50">Sign out</button>
            </form>
          </span>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Téléphone : barre du haut */}
        <div className="dk flex items-center justify-between bg-night px-5 pb-4 pt-[52px] lg:hidden">
          <span className="flex items-center gap-2">
            <Mark height={22} color="var(--blush50)" />
            <span className="font-serif text-[22px]">Studio</span>
            <span className="font-mono text-[10px] text-mutedDark">private</span>
          </span>
          <form action={signOut}>
            <button aria-label="Sign out" className="flex h-[34px] w-[34px] items-center justify-center rounded-full font-serif text-[15px] italic text-blush50" style={{ background: "linear-gradient(180deg,var(--rose),var(--terra))" }}>
              RK
            </button>
          </form>
        </div>
        {access.mode === "demo" && (
          <p className="bg-soft px-5 py-2.5 text-[13px] text-tx lg:px-10">Demo mode: Supabase is not connected yet, so the studio shows example data and nothing is saved.</p>
        )}
        <main className="flex flex-col gap-[18px] px-5 pb-[120px] pt-5 lg:gap-6 lg:px-10 lg:pb-12 lg:pt-9">{children}</main>
      </div>
      <TabBar />
    </div>
  );
}
