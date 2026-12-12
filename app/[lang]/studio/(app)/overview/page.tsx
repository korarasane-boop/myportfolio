import { Card, Head, Note } from "@/components/studio/parts";
import { Btn, Chip } from "@/components/ui";
import { adminClient } from "@/lib/server/supabase";

export const dynamic = "force-dynamic";

const greet = () => {
  const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Africa/Porto-Novo" }).format(new Date()));
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
};

function BarList({ title, rows, note }: { title: string; rows: [string, number][]; note?: string }) {
  return (
    <Card className="flex-1">
      <h2 className="text-[17px] font-bold">{title}</h2>
      {rows.map(([l, v]) => (
        <div key={l} className="flex flex-col gap-1.5">
          <div className="flex justify-between text-sm">
            <span>{l}</span>
            <span className="text-[13px] font-semibold text-mu">{v}%</span>
          </div>
          <div className="h-1.5 rounded-[3px] bg-soft">
            <div className="h-1.5 rounded-[3px] bg-ac" style={{ width: `${v}%` }} />
          </div>
        </div>
      ))}
      {note && <p className="text-xs text-mu">{note}</p>}
    </Card>
  );
}

export default async function Overview() {
  // Messages réels si Supabase est connecté ; le reste = chiffres d'exemple en attendant l'API Vercel Analytics.
  const db = adminClient();
  let newMessages = "3";
  if (db) {
    const { count } = await db.from("contact_messages").select("id", { count: "exact", head: true }).eq("status", "new");
    newMessages = String(count ?? 0);
  }
  const bars = Array.from({ length: 30 }, (_, i) => 30 + Math.round(50 * Math.abs(Math.sin(i * 1.7)) + i * 1.6));
  const max = Math.max(...bars);
  return (
    <>
      <Head
        title={`${greet()}, *Rasane*`}
        sub="Here is how your portfolio is doing."
        right={
          <div className="flex flex-wrap items-center gap-1.5">
            {["7 days", "30 days", "12 months"].map((l, i) => (
              <Chip key={l} active={i === 1}>
                {l}
              </Chip>
            ))}
            <span className="hidden lg:inline">
              <Btn href="/" kind="glassL" sm>
                View site ↗
              </Btn>
            </span>
          </div>
        }
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {[
          ["Visitors", "1,284", "+18% vs last month"],
          ["Page views", "4,920", "+11%"],
          ["Avg. time on site", "2 min 41", "+9%"],
          ["New messages", newMessages, "12 this month"],
        ].map(([a, b, c]) => (
          <Card key={a} className="!gap-2">
            <span className="text-[13px] text-mu">{a}</span>
            <span className="text-[26px] font-bold tracking-tight lg:text-[32px]">{b}</span>
            <span className="self-start rounded-full bg-soft px-2.5 py-1 text-xs font-semibold text-ac">{c}</span>
          </Card>
        ))}
      </div>
      <Card>
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-bold">Visitors per day</h2>
          <span className="text-[13px] text-mu">Last 30 days</span>
        </div>
        <div className="flex h-[140px] items-end gap-1 lg:h-[200px] lg:gap-2" role="img" aria-label="Visitors per day, last 30 days">
          {bars.map((v, i) => (
            <span key={i} className={`flex-1 rounded ${i === bars.length - 1 ? "bg-ac" : "bg-soft"} ${i % 2 && i < 15 ? "hidden lg:block" : ""}`} style={{ height: `${(v / max) * 100}%` }} />
          ))}
        </div>
      </Card>
      <div className="flex flex-col gap-4 lg:flex-row">
        <BarList title="Where visitors come from" rows={[["Benin", 46], ["France", 14], ["Canada", 9], ["United States", 7], ["Côte d’Ivoire", 6], ["Other countries", 18]]} note="Visitors from 23 countries this month." />
        <BarList title="Traffic sources" rows={[["LinkedIn", 34], ["Instagram", 27], ["Direct", 18], ["Google", 13], ["GitHub", 8]]} />
      </div>
      <div className="flex flex-col gap-4 lg:flex-row">
        <Card className="flex-1">
          <h2 className="text-[17px] font-bold">Most viewed</h2>
          {[["Home", "1,980"], ["Projects", "1,104"], ["TruEats (project page)", "612"], ["About", "540"], ["The lab", "388"]].map(([l, v]) => (
            <div key={l} className="flex justify-between py-2 text-sm">
              <span>{l}</span>
              <span className="font-semibold text-mu">{v}</span>
            </div>
          ))}
        </Card>
        <Card className="flex-1">
          <h2 className="text-[17px] font-bold">Engagement</h2>
          {[["Intro watched to the end", "61%", "39% pressed Skip"], ["CV downloads", "37", "this month"], ["Intro video plays", "212", "with sound: 148"], ["Device", "68% phone", "32% desktop"]].map(([l, v, d]) => (
            <div key={l} className="flex items-center justify-between py-1.5">
              <span className="flex flex-col gap-0.5">
                <span className="text-sm">{l}</span>
                <span className="text-xs text-mu">{d}</span>
              </span>
              <span className="text-lg font-bold text-ac">{v}</span>
            </div>
          ))}
        </Card>
      </div>
      <Note>Example figures. Real stats will come from Vercel Analytics (cookie-free, GDPR-friendly) and Supabase (messages, CV downloads, intro watched / skipped).</Note>
    </>
  );
}
