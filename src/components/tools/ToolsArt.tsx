import type { ReactNode } from "react";
import Link from "next/link";
import { IconTile, Line, ScenePanel, darkCard, type IconName } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { analysisTools, calendarEvents, type ToolKey } from "@/content/analysis-tools";

/** Hero aside for the single-purpose calculators: a ticket showing the formula and a worked example. */
export function FormulaScene({ id, icon, label, formula, rows, result }: { id: string; icon: IconName; label: string; formula: string; rows: [string, string][]; result: [string, string] }) {
  return (
    <ScenePanel id={id}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold tracking-[0.18em] text-gold-400 uppercase">{label}</span>
        <IconTile name={icon} size="sm" tone="dark" />
      </div>
      <p className="mt-6 rounded-2xl bg-white/5 px-4 py-3 font-mono text-sm leading-relaxed text-white/85 ring-1 ring-white/10">{formula}</p>
      <dl className="mt-6 space-y-2.5">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-4 border-b border-dashed border-white/15 pb-2.5 text-sm">
            <dt className="text-white/60">{k}</dt>
            <dd className="font-semibold tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex items-end justify-between gap-4 rounded-2xl bg-gold-400 px-5 py-4 text-brand-950">
        <span className="text-xs font-bold tracking-wider uppercase">{result[0]}</span>
        <span className="font-display text-3xl font-bold tabular-nums">{result[1]}</span>
      </div>
    </ScenePanel>
  );
}

/** Hero aside for the calendar: the high-impact releases of the sample week. */
export function CalendarScene() {
  const highlights = calendarEvents.filter((e) => e.impact === "high").slice(-5);
  return (
    <ScenePanel id="calendar-hero">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold tracking-[0.18em] text-gold-400 uppercase">This week · High impact</span>
        <IconTile name="calendar" size="sm" tone="dark" />
      </div>
      <ul className="mt-6 space-y-2.5">
        {highlights.map((e) => (
          <li key={`${e.date}-${e.event}-${e.currency}`} className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
            <span className="w-14 shrink-0 text-center">
              <span className="block text-[10px] font-bold tracking-wider text-white/50 uppercase">{e.date.slice(0, 3)}</span>
              <span className="block font-mono text-sm font-bold">{e.time}</span>
            </span>
            <span className="rounded-md bg-gold-400 px-1.5 py-0.5 font-mono text-[10px] font-bold text-brand-950">{e.currency}</span>
            <span className="min-w-0 flex-1 truncate text-sm font-semibold">{e.event}</span>
            <span aria-hidden className="flex gap-0.5">
              {[0, 1, 2].map((n) => (
                <span key={n} className="h-3 w-1 rounded-sm bg-rose-400" />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </ScenePanel>
  );
}

/** "How it works" band: formula card next to the explanation. */
export function FormulaBand({ id, eyebrow, title, lead, formula, children }: { id: string; eyebrow: string; title: ReactNode; lead: string; formula: string; children: ReactNode }) {
  return (
    <Section tone="dark" glow="top">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
        <Reveal>
          <SectionHeading align="left" eyebrow={eyebrow} title={title} text={lead} />
        </Reveal>
        <Reveal variant="right" className="band-card relative isolate overflow-hidden rounded-[1.75rem] p-7 sm:p-9">
          <Ribbons id={`formula-${id}`} tone="dark" className="inset-0 h-full w-full opacity-60" />
          <p className="text-[11px] font-bold tracking-[0.18em] text-gold-400 uppercase">The formula</p>
          <p className="mt-3 font-display text-xl leading-snug font-bold text-white sm:text-2xl">{formula}</p>
          <div className="mt-5 space-y-3 text-sm leading-relaxed text-muted">{children}</div>
        </Reveal>
      </div>
    </Section>
  );
}

/** Links to the other analysis tools. */
export function MoreTools({ current }: { current?: ToolKey }) {
  const tools = analysisTools.filter((t) => t.key !== current);
  return (
    <Section tone="dark" glow="top">
      <SectionHeading
        align="center"
        eyebrow="More Trading Tools"
        title={
          <>
            Plan every trade with <span>precision</span>
          </>
        }
        text="Pipze gives you the calculators and tools you need to trade smarter."
      />
      <ul className={`mt-12 grid gap-4 sm:grid-cols-2 ${tools.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-3"}`}>
        {tools.map((tool, i) => (
          <li key={tool.key}>
            <Reveal delay={i * 60} className={`group h-full ${darkCard}`}>
              <Link href={tool.href} className="flex h-full flex-col p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400">
                <Ribbons id={`more-${current ?? "all"}-${tool.key}`} tone="dark" className="inset-0 h-full w-full" />
                <Line name={tool.icon} strokeWidth={1.6} className="pointer-events-none absolute -right-3 -bottom-3 -z-10 size-24 text-white/[0.06] transition duration-500 group-hover:-rotate-6 group-hover:text-gold-400/[0.12]" />
                <IconTile name={tool.icon} size="sm" tone="dark" />
                <span className="mt-5 font-display text-lg font-bold text-white">{tool.title}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-white/70">{tool.text}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 transition group-hover:gap-2.5">
                  Open tool <span aria-hidden>→</span>
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
