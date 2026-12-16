"use server";
import { headers } from "next/headers";
import { Resend } from "resend";
import { contactSchema, SUBJECTS } from "@/lib/contact-schema";
import { adminClient } from "@/lib/server/supabase";
import { contactEmail } from "@/lib/email-template";

export type ContactState = { ok: boolean; errors?: Record<string, true>; error?: "generic" | "rate"; subjectIndex?: number; name?: string; email?: string };

const SUBJECT_EN = ["Job offer", "Internship", "Freelance project", "Collaboration", "Podcast: guest or idea", "Other"];

// Limite de débit de secours (mémoire) si Supabase n'est pas encore connecté : 3 messages / heure / IP.
const memory = new Map<string, number[]>();

async function verifyTurnstile(token: string | null, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // pas encore configuré
  if (!token) return false;
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  const j = (await r.json()) as { success?: boolean };
  return !!j.success;
}

export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  // 1. Robots : champ piège + délai minimum de remplissage (3 s)
  if (form.get("website")) return { ok: true };
  const started = Number(form.get("started") || 0);
  if (!started || Date.now() - started < 3000) return { ok: false, error: "generic" };

  // 2. Validation serveur (on ne fait jamais confiance au navigateur)
  const parsed = contactSchema.safeParse({
    name: form.get("name"),
    email: form.get("email"),
    subject: form.get("subject"),
    message: form.get("message"),
    consent: form.get("consent"),
    lang: form.get("lang"),
  });
  if (!parsed.success) {
    const errors: Record<string, true> = {};
    for (const i of parsed.error.issues) errors[String(i.path[0])] = true;
    return { ok: false, errors };
  }
  const m = parsed.data;
  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";

  // 3. Anti-spam Turnstile
  if (!(await verifyTurnstile(form.get("cf-turnstile-response") as string | null, ip))) return { ok: false, error: "generic" };

  // 4. Limite de débit
  const db = adminClient();
  const ipHash = Buffer.from(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip + (process.env.IP_SALT || "lc")))).toString("hex").slice(0, 32);
  if (db) {
    const since = new Date(Date.now() - 3600_000).toISOString();
    const { count } = await db.from("contact_messages").select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", since);
    if ((count ?? 0) >= 3) return { ok: false, error: "rate" };
  } else {
    const now = Date.now();
    const list = (memory.get(ipHash) || []).filter((x) => now - x < 3600_000);
    if (list.length >= 3) return { ok: false, error: "rate" };
    memory.set(ipHash, [...list, now]);
  }

  // 5. Enregistrement (Supabase) puis e-mail (Resend)
  try {
    if (db) {
      const { error } = await db.from("contact_messages").insert({ name: m.name, email: m.email, subject: m.subject, message: m.message, locale: m.lang, ip_hash: ipHash });
      if (error) throw error;
    }
    const key = process.env.RESEND_API_KEY;
    if (key) {
      const resend = new Resend(key);
      const subj = SUBJECT_EN[SUBJECTS.indexOf(m.subject)];
      const mail = contactEmail({ name: m.name, email: m.email, subject: subj, message: m.message, locale: m.lang });
      const { error: sendError } = await resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL || "LadyCreAItive <onboarding@resend.dev>",
        to: process.env.CONTACT_TO_EMAIL || "rasanedev@gmail.com",
        replyTo: m.email,
        subject: `[Portfolio] ${subj} — ${m.name}`,
        html: mail.html,
        text: mail.text,
      });
      if (sendError) {
        console.error("[contact] resend", sendError);
        if (!db) throw sendError; // sans base de données, le message serait perdu
      }
    }
    if (!db && !key) console.warn("[contact] Supabase et Resend ne sont pas encore configurés : message non transmis.");
  } catch (e) {
    console.error("[contact]", e);
    return { ok: false, error: "generic" };
  }
  return { ok: true, subjectIndex: SUBJECTS.indexOf(m.subject), name: m.name, email: m.email };
}
