import { NextResponse, type NextRequest } from "next/server";
import { isAdminEmail, sessionClient } from "@/lib/server/auth";

// Retour du lien magique : échange le code contre une session, puis vérifie l'e-mail autorisé.
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const sb = await sessionClient();
  if (sb && code) {
    const { data } = await sb.auth.exchangeCodeForSession(code);
    if (data.user && isAdminEmail(data.user.email)) return NextResponse.redirect(new URL("/studio/overview", req.url));
    await sb.auth.signOut();
  }
  return NextResponse.redirect(new URL("/studio", req.url));
}
