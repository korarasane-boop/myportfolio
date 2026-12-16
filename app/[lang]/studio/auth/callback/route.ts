import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { isAdminEmail } from "@/lib/server/auth";
import { supabaseConfigured } from "@/lib/server/supabase";

// Retour du lien magique : échange le code (ou le jeton) contre une session, puis vérifie l'e-mail autorisé.
// En cas d'échec, on revient sur /studio avec une raison courte (?e=…) affichée sous le formulaire
// et écrite dans les journaux Vercel.
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const back = (reason: string) => {
    console.error("[studio] sign-in failed:", reason);
    return NextResponse.redirect(new URL(`/studio?e=${encodeURIComponent(reason)}`, req.url));
  };
  if (p.get("error_description")) return back(p.get("error_description")!);
  if (!supabaseConfigured()) return back("supabase-not-configured");
  // Les cookies de session sont posés directement sur la réponse de redirection.
  const jar: { name: string; value: string; options: Record<string, unknown> }[] = [];
  const sb = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        for (const c of list) jar.push({ name: c.name, value: c.value, options: { ...c.options, httpOnly: true, secure: true, sameSite: "lax" } });
      },
    },
  });
  const withCookies = (res: NextResponse) => {
    for (const c of jar) res.cookies.set(c.name, c.value, c.options);
    return res;
  };

  const code = p.get("code");
  const tokenHash = p.get("token_hash");
  let email: string | undefined;
  if (code) {
    const { data, error } = await sb.auth.exchangeCodeForSession(code);
    if (error) return back(error.message);
    email = data.user?.email;
  } else if (tokenHash) {
    const { data, error } = await sb.auth.verifyOtp({ token_hash: tokenHash, type: (p.get("type") as EmailOtpType) || "email" });
    if (error) return back(error.message);
    email = data.user?.email;
  } else {
    return back("missing-code");
  }

  if (!isAdminEmail(email)) {
    await sb.auth.signOut();
    return withCookies(back("not-allowed"));
  }
  return withCookies(NextResponse.redirect(new URL("/studio/overview", req.url)));
}
