import { ProjectCard } from "@/components/ProjectCard";
import { Icon } from "@/components/Icon";
import { FakeSite } from "@/components/FakeSite";
import { Card, Head, Note } from "@/components/studio/parts";
import { Chip } from "@/components/ui";
import { publish } from "../../actions";

export const dynamic = "force-dynamic";

const input = "w-full rounded-[14px] border border-line bg-bg px-3.5 py-3 text-[15px] outline-none focus:border-ac";

function Field({ label, hint, name, value, tall }: { label: string; hint?: string; name: string; value: string; tall?: boolean }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="flex justify-between">
        <span className="text-[13px] font-semibold">{label}</span>
        {hint && <span className="text-xs text-mu">{hint}</span>}
      </span>
      {tall ? <textarea name={name} defaultValue={value} rows={4} className={input} /> : <input name={name} defaultValue={value} className={input} />}
    </label>
  );
}

export default function EditContent() {
  return (
    <form action={publish} className="flex flex-col gap-[18px] lg:gap-6">
      <input type="hidden" name="section" value="projects" />
      <input type="hidden" name="key" value="trueats" />
      <input type="hidden" name="type" value="Team · Mobile app" />
      <input type="hidden" name="tools" value="Flutter, Figma, UML modelling" />
      <Head
        title="Edit *content*"
        sub="Change a text, a picture or a project. The site updates by itself."
        right={
          <div className="flex gap-2">
            <button type="button" className="btn btn-glassL glass-light btn-sm">
              Save draft
            </button>
            <button type="submit" className="btn btn-ink btn-sm">
              <Icon name="right" size={16} />
              Publish
            </button>
          </div>
        }
      />
      <div className="flex items-center gap-2.5 rounded-2xl bg-soft px-4 py-3 text-sm">
        <Icon name="check" size={18} className="shrink-0 text-ac" />
        Art direction locked: fonts, colours, spacing and animations stay LadyCreAItive. You only change the content.
      </div>
      <div className="flex flex-wrap gap-2">
        {["Home", "Projects", "The lab", "Certifications", "Podcast", "About & CV", "Contact", "SEO"].map((l, i) => (
          <Chip key={l} active={i === 1}>
            {l}
          </Chip>
        ))}
      </div>
      <div className="flex flex-col items-start gap-5 lg:flex-row">
        <Card className="w-full flex-1 !gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Projects › TruEats</h2>
            <span className="rounded-full bg-soft px-2.5 py-1 text-xs font-semibold text-ac">Draft</span>
          </div>
          <Field label="Title" name="title" value="TruEats" hint="Wrap one word in *stars* to set it in italic" />
          <Field label="One-line description" name="description" value="A trusted review app for restaurants and cafés in Benin." hint="58 / 120" />
          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold">Type of project</span>
            <div className="flex flex-wrap gap-2">
              <Chip>Solo</Chip>
              <Chip active>Team</Chip>
              <Chip active>Mobile app</Chip>
              <Chip>Web</Chip>
              <Chip>UI/UX</Chip>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold">Tools used</span>
            <div className="flex flex-wrap gap-1.5">
              {["Flutter", "Figma", "UML modelling"].map((x) => (
                <span key={x} className="inline-flex items-center gap-1.5 rounded-full bg-soft px-3 py-1.5 text-[13px] font-medium">
                  {x} <Icon name="close" size={12} className="text-mu" />
                </span>
              ))}
              <span className="rounded-full border border-line px-3 py-1.5 text-[13px] font-medium text-ac">+ Add a tool</span>
            </div>
          </div>
          <label className="flex cursor-pointer items-center gap-3.5 rounded-2xl border border-dashed border-line p-3.5">
            <span className="h-16 w-24 shrink-0 overflow-hidden rounded-[10px]" style={{ containerType: "inline-size" }}>
              <FakeSite i={1} tall={1.4} />
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-sm font-semibold">Screenshot or screen recording</span>
              <span className="text-xs text-mu">Drop a file. It is cropped to 3:2 and turned into an auto-scrolling capture.</span>
            </span>
            <input type="file" accept="image/jpeg,image/png,image/webp,video/mp4" className="sr-only" />
          </label>
          <Field label="Live site" name="live" value="https://…" hint="Optional" />
          <Field label="The problem" name="problem" value="Students and families never know which restaurant to trust…" hint="Problem · Solution · What I learned" tall />
        </Card>
        <div className="flex w-full flex-col gap-3 lg:w-[380px]">
          <span className="flex items-center gap-2 text-[13px] font-semibold text-mu">
            <span className="h-2 w-2 rounded-full bg-[#2BB673]" />
            Live preview, exactly as on the site
          </span>
          <ProjectCard
            lang="en"
            labels={{ solo: "Solo", team: "Team", open: "Open" }}
            p={{ slug: "projet-2", shot: 1, title: "TruEats", kind: { en: "Mobile app", fr: "App mobile" }, year: 2026, team: true, tools: ["Flutter", "Figma", "UML modelling"], summary: "A trusted review app for restaurants and cafés in Benin.", category: "Mobile", url: "" }}
          />
          <Note>The preview uses the real site components. “Publish” updates the site in under a minute (Next.js revalidation), with no redeploy. Every version is kept: undo in 1 click.</Note>
        </div>
      </div>
    </form>
  );
}
