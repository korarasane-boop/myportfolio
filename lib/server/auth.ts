import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { supabaseConfigured } from "./supabase";

/** Client Supabase lié à la session du navigateur (cookie HttpOnly). */
export async function sessionClient() {
  if (!supabaseConfigured()) return null;
  const store = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          for (const { name, value, options } of list) store.set(name, value, { ...options, httpOnly: true, secure: true, sameSite: "lax" });
        } catch {
          // appelé depuis un composant serveur : le proxy rafraîchit la session
        }
      },
    },
  });
}

export const isAdminEmail = (email?: string | null) => !!email && !!process.env.ADMIN_EMAIL && email.toLowerCase() === process.env.ADMIN_EMAIL.toLowerCase();

/**
 * Accès au Studio.
 * - Supabase connecté : seule une session dont l'e-mail = ADMIN_EMAIL passe.
 * - Supabase pas encore connecté : mode démo (données d'exemple uniquement, rien n'est enregistré).
 */
export async function studioAccess(): Promise<{ mode: "admin"; email: string } | { mode: "demo" } | { mode: "denied" }> {
  const sb = await sessionClient();
  if (!sb) return { mode: "demo" };
  const { data } = await sb.auth.getUser();
  if (data.user && isAdminEmail(data.user.email)) return { mode: "admin", email: data.user.email! };
  return { mode: "denied" };
}
