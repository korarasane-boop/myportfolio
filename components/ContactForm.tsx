"use client";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { sendMessage, type ContactState } from "@/app/[lang]/(site)/contact/actions";
import { SUBJECTS } from "@/lib/contact-schema";
import { href, type Locale } from "@/lib/i18n";
import type { Messages } from "@/messages/en";
import { Icon } from "./Icon";

const field = "w-full rounded-[14px] border border-line bg-bg px-4 py-[15px] text-[15px] text-tx placeholder:text-mu outline-none transition-colors focus:border-ac";

export function ContactForm({ lang, t }: { lang: Locale; t: Messages["contact"] }) {
  const router = useRouter();
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, { ok: false });
  const [subject, setSubject] = useState(0);
  const [open, setOpen] = useState(false);
  const [started] = useState(() => Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!state.ok) return;
    // le formulaire est vidé après l'envoi (React 19) : on prend le nom et l'e-mail renvoyés par le serveur
    try {
      sessionStorage.setItem("sent", JSON.stringify({ name: state.name, email: state.email, subject: state.subjectIndex ?? subject }));
    } catch {}
    router.push(href(lang, "/contact/sent"));
  }, [state, router, lang, subject]);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!listRef.current?.parentElement?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [open]);

  const err = state.errors || {};
  const showErr = (k: string, msg: string) => (err[k] ? <p className="text-[13px] text-[#B42318] dark:text-[#F2988A]">{msg}</p> : null);

  return (
    <form
      ref={formRef}
      // envoi manuel : React ne vide pas le formulaire, donc rien n'est perdu en cas d'erreur
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
      noValidate className="card flex w-full flex-col gap-[18px] rounded-[28px] p-5 lg:w-[620px] lg:shrink-0 lg:p-8">
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="started" value={started} />
      <input type="hidden" name="subject" value={SUBJECTS[subject]} />
      {/* champ piège pour les robots */}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">{t.name}</span>
        <input name="name" required maxLength={100} autoComplete="name" placeholder={t.namePh} className={field} aria-invalid={!!err.name} />
        {showErr("name", t.errName)}
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">{t.email}</span>
        <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder={t.emailPh} className={field} aria-invalid={!!err.email} />
        {showErr("email", t.errEmail)}
      </label>
      <div className="relative flex flex-col gap-2">
        <span id="subj-l" className="text-sm font-medium">
          {t.subject}
        </span>
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby="subj-l"
          onClick={() => setOpen(!open)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setSubject((s) => Math.min(t.subjects.length - 1, s + 1));
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              setSubject((s) => Math.max(0, s - 1));
            }
            if (e.key === "Escape") setOpen(false);
          }}
          className={`${field} flex items-center justify-between text-left ${open ? "border-ac" : ""}`}
        >
          {t.subjects[subject]}
          <Icon name="down" size={18} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        {open && (
          <ul ref={listRef} role="listbox" aria-labelledby="subj-l" className="card z-10 flex flex-col gap-0.5 rounded-2xl p-1.5">
            {t.subjects.map((s, i) => (
              <li key={s} role="option" aria-selected={i === subject}>
                <button
                  type="button"
                  onClick={() => {
                    setSubject(i);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-[10px] px-3 py-[11px] text-left text-[15px] ${i === subject ? "bg-soft font-semibold" : "hover:bg-bg2"}`}
                >
                  {s}
                  {i === subject && <Icon name="check" size={16} className="text-ac" />}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">{t.message}</span>
        <textarea name="message" required minLength={20} maxLength={5000} rows={5} placeholder={t.messagePh} className={`${field} min-h-[120px] resize-y`} aria-invalid={!!err.message} />
        {showErr("message", t.errMessage)}
      </label>
      <label className="flex items-start gap-2.5">
        <input type="checkbox" name="consent" className="mt-0.5 h-5 w-5 shrink-0 rounded-md accent-[var(--ac)]" />
        <span className="text-[13px] text-mu">{t.consent}</span>
      </label>
      {showErr("consent", t.errConsent)}
      {siteKey && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={siteKey} data-appearance="interaction-only" />
        </>
      )}
      {state.error && <p className="text-[13px] text-[#B42318] dark:text-[#F2988A]" role="alert">{state.error === "rate" ? t.errRate : t.errGeneric}</p>}
      <button type="submit" disabled={pending} className="btn btn-ink w-full py-4 text-base disabled:opacity-60">
        <Icon name="right" size={18} />
        {pending ? t.sending : t.send}
      </button>
    </form>
  );
}
