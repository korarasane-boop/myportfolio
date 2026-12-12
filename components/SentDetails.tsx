"use client";
import { useSyncExternalStore } from "react";
import type { Messages } from "@/messages/en";

type Sent = { name?: string; email?: string; subject?: number };
const read = () => {
  try {
    return sessionStorage.getItem("sent") || "";
  } catch {
    return "";
  }
};

export function SentDetails({ t }: { t: Messages["contact"] }) {
  const raw = useSyncExternalStore(() => () => {}, read, () => "");
  const s: Sent = raw ? JSON.parse(raw) : {};
  return (
    <>
      <p className="t-lg max-w-[330px] text-center text-mu lg:max-w-[560px]">{t.sentText.replace("{{Name}}", s.name || "{{Name}}")}</p>
      <div className="card-flat flex w-full flex-col gap-1.5 rounded-[20px] p-[18px] lg:w-[460px]">
        <span className="text-sm font-semibold">
          {t.sentSubject}
          {t.subjects[s.subject ?? 0]}
        </span>
        <span className="text-[13px] text-mu">
          {t.sentCopy}
          {s.email || "{{you@example.com}}"}
        </span>
      </div>
    </>
  );
}
