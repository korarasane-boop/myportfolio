"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isAdminEmail, sessionClient, studioAccess } from "@/lib/server/auth";
import { adminClient } from "@/lib/server/supabase";

export type SignInState = { status: "idle" | "sent" | "denied" | "demo" | "error"; reason?: string };

export async function signIn(_: SignInState, form: FormData): Promise<SignInState> {
  const sb = await sessionClient();
  if (!sb) return { status: "demo" };
  const email = String(form.get("email") || "").trim();
  // Réponse identique pour un e-mail non autorisé : on ne révèle rien.
  if (!isAdminEmail(email)) return { status: "sent" };
  const h = await headers();
  const origin = `${h.get("x-forwarded-proto") || "https"}://${h.get("host")}`;
  const { error } = await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: false, emailRedirectTo: `${origin}/studio/auth/callback` } });
  if (error) {
    console.error("[studio] signInWithOtp:", error.status, error.message);
    // message court et sans danger (ex. limite d'envoi d'e-mails atteinte)
    return { status: "error", reason: error.message.slice(0, 160) };
  }
  return { status: "sent" };
}

export async function signOut() {
  const sb = await sessionClient();
  await sb?.auth.signOut();
  redirect("/studio");
}

const contentSchema = z.object({
  section: z.string().max(40),
  key: z.string().max(80),
  title: z.string().max(120),
  description: z.string().max(120),
  type: z.string().max(40),
  tools: z.string().max(400),
  live: z.string().max(300),
  problem: z.string().max(2000),
});

/** « Publish » : enregistre la version (historique gardé) puis met le site à jour sans redéploiement. */
export async function publish(form: FormData) {
  const access = await studioAccess();
  if (access.mode === "denied") redirect("/studio");
  if (access.mode === "admin") {
    const data = contentSchema.parse(Object.fromEntries(form));
    const db = adminClient();
    if (db) {
      await db.from("content_versions").insert({ section: data.section, key: data.key, value: data, author: access.email });
      await db.from("site_content").upsert({ section: data.section, key: data.key, value: data, status: "published", updated_by: access.email });
      await db.from("activity_log").insert({ actor: access.email, action: "publish", target: `${data.section}/${data.key}` });
    }
    revalidatePath("/", "layout");
  }
  redirect("/studio/published");
}
