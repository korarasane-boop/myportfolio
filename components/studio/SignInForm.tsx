"use client";
import Link from "next/link";
import { useActionState, useState } from "react";
import { signIn, type SignInState } from "@/app/[lang]/studio/actions";
import { Icon } from "../Icon";
import { LogoFull } from "../Logo";

export function SignInForm({ demo, linkError }: { demo: boolean; linkError?: string }) {
  const [state, action, pending] = useActionState<SignInState, FormData>(signIn, { status: "idle" });
  const [pk, setPk] = useState(false);
  return (
    <div className="glass-dark relative flex w-full max-w-[460px] flex-col items-center gap-[18px] rounded-[32px] p-7 text-center lg:p-11">
      <LogoFull size={28} />
      <h1 className="text-[26px] font-bold lg:text-3xl">Private studio</h1>
      <p className="text-sm text-mutedDark">Only Rasane can sign in here. This page is not linked anywhere on the site.</p>
      <form action={action} className="flex w-full flex-col gap-[18px] text-left">
        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-semibold">Email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="rasanedev@gmail.com" className="glass-dark rounded-[14px] px-4 py-3.5 text-[15px] text-blush50 outline-none placeholder:text-mutedDark focus:border-blush" />
        </label>
        <button disabled={pending} className="btn btn-blush w-full">
          <Icon name="mail" size={18} />
          Send me a sign-in link
        </button>
      </form>
      <button type="button" onClick={() => setPk(true)} className="btn btn-glass glass-dark w-full">
        <Icon name="check" size={18} />
        Use my passkey
      </button>
      {state.status === "sent" && <p className="text-[13px] text-blush" role="status">If this email is allowed, the sign-in link is on its way.</p>}
      {linkError && state.status === "idle" && (
        <p className="text-[13px] text-[#F2988A]" role="alert">
          The sign-in link did not work ({linkError}). Ask for a new link and open it in this same browser, within a few minutes.
        </p>
      )}
      {state.status === "error" && (
        <p className="text-[13px] text-[#F2988A]" role="alert">
          Something went wrong{state.reason ? ` (${state.reason})` : ""}. Please try again in a few minutes.
        </p>
      )}
      {pk && <p className="text-[13px] text-mutedDark">Passkeys will be switched on once Supabase is connected. Use the email link for now.</p>}
      {(demo || state.status === "demo") && (
        <p className="text-[13px] text-mutedDark">
          Demo mode (Supabase not connected yet):{" "}
          <Link href="/studio/overview" className="font-semibold text-blush underline">
            preview the studio with example data
          </Link>
          .
        </p>
      )}
    </div>
  );
}
