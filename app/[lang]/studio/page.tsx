import { redirect } from "next/navigation";
import { SignInForm } from "@/components/studio/SignInForm";
import { studioAccess } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

export default async function StudioSignIn({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { e } = await searchParams;
  const access = await studioAccess();
  if (access.mode === "admin") redirect("/studio/overview");
  return (
    <main className="dk relative flex min-h-[100dvh] items-center justify-center overflow-hidden px-5" style={{ background: "linear-gradient(180deg,var(--night),var(--cocoa))" }}>
      <span className="halo" style={{ width: 480, height: 480, left: "60%", top: -120, background: "rgb(247 214 207/.2)", filter: "blur(100px)" }} aria-hidden="true" />
      <span className="halo" style={{ width: 520, height: 520, left: -160, bottom: -160, background: "rgb(176 80 62/.28)", filter: "blur(100px)" }} aria-hidden="true" />
      <SignInForm demo={access.mode === "demo"} linkError={e?.slice(0, 160)} />
    </main>
  );
}
