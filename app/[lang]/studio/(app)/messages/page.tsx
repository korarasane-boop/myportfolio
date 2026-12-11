import { Head, Note } from "@/components/studio/parts";
import { adminClient } from "@/lib/server/supabase";

export const dynamic = "force-dynamic";

type Msg = { id: string; name: string; email: string; subject: string; message: string; created_at: string; status: string };
const EXAMPLES: [string, string, string, string, boolean][] = [
  ["Aïcha D.", "A website", "Cotonou, Benin", "2 h ago", true],
  ["Marc L.", "An internship or a job", "Montréal, Canada", "Yesterday", true],
  ["Studio K.", "AI motion video", "Paris, France", "Mon", true],
  ["Kodjo A.", "A mobile app", "Lomé, Togo", "Dec 2", false],
];

export default async function Messages() {
  const db = adminClient();
  let rows: Msg[] | null = null;
  if (db) {
    const { data } = await db.from("contact_messages").select("id,name,email,subject,message,created_at,status").order("created_at", { ascending: false }).limit(100);
    rows = (data as Msg[]) ?? [];
  }
  return (
    <>
      <Head title="*Messages*" sub="From the contact form. You also get each one by e-mail at rasanedev@gmail.com." />
      <ul className="flex flex-col gap-2.5">
        {rows
          ? rows.map((m) => (
              <li key={m.id} className="card-flat flex flex-col gap-2 rounded-[18px] p-4">
                <div className="flex items-center gap-3.5">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${m.status === "new" ? "bg-ac" : "bg-line"}`} />
                  <span className="flex flex-1 flex-col gap-1">
                    <span className="flex items-center gap-2">
                      <b className="text-[15px]">{m.name}</b>
                      <span className="rounded-full bg-soft px-2 py-[3px] text-[11px] font-medium">{m.subject}</span>
                    </span>
                    <span className="text-xs text-mu">
                      {m.email} · {new Date(m.created_at).toLocaleString("en-GB")}
                    </span>
                  </span>
                  <a href={`mailto:${m.email}`} className="btn btn-ink btn-sm">
                    Reply
                  </a>
                </div>
                <p className="whitespace-pre-wrap pl-[22px] text-sm text-mu">{m.message}</p>
              </li>
            ))
          : EXAMPLES.map(([n, s, c, t, u]) => (
              <li key={n} className="card-flat flex items-center gap-3.5 rounded-[18px] p-4">
                <span className={`h-2 w-2 shrink-0 rounded-full ${u ? "bg-ac" : "bg-line"}`} />
                <span className="flex flex-1 flex-col gap-1">
                  <span className="flex items-center gap-2">
                    <b className="text-[15px]">{n}</b>
                    <span className="rounded-full bg-soft px-2 py-[3px] text-[11px] font-medium">{s}</span>
                  </span>
                  <span className="text-xs text-mu">
                    {c} · {t}
                  </span>
                </span>
                <span className="btn btn-ink btn-sm">Reply</span>
              </li>
            ))}
      </ul>
      <Note>{rows ? "Protected by an invisible anti-spam (Turnstile) and limited to 3 messages per hour per visitor." : "Example messages. Protected by an invisible anti-spam (Turnstile) and limited to 3 messages per hour per visitor."}</Note>
    </>
  );
}
