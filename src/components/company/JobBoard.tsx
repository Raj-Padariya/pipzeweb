"use client";

import { useState } from "react";
import { Glyph } from "@/components/art/Art";
import { lightCard } from "@/components/inner/FundingFeesArt";
import type { Job } from "@/content/company-careers";

const ALL = "all";
const select =
  "h-12 w-full appearance-none rounded-xl border border-line bg-white pr-10 pl-4 text-sm font-medium text-ink focus:border-brand-500 focus:ring-2 focus:ring-brand-300/60 focus:outline-none";

const chevron = (
  <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute right-4 bottom-4 size-4 text-brand-700" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const unique = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b));

// Open roles with department/location filters, linking each card to its live job description.
export function JobBoard({ jobs }: { jobs: Job[] }) {
  const [department, setDepartment] = useState(ALL);
  const [location, setLocation] = useState(ALL);

  const departments = unique(jobs.map((j) => j.department));
  const locations = unique(jobs.map((j) => j.location));
  const shown = jobs.filter((j) => (department === ALL || j.department === department) && (location === ALL || j.location === location));

  return (
    <div>
      <div className={`grid gap-4 p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:p-6 ${lightCard}`}>
        <label className="relative flex flex-col gap-1.5">
          {chevron}
          <span className="text-xs font-semibold text-ink">Department</span>
          <select value={department} onChange={(e) => setDepartment(e.target.value)} className={select}>
            <option value={ALL}>All departments</option>
            {departments.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <label className="relative flex flex-col gap-1.5">
          {chevron}
          <span className="text-xs font-semibold text-ink">Location</span>
          <select value={location} onChange={(e) => setLocation(e.target.value)} className={select}>
            <option value={ALL}>All locations</option>
            {locations.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={() => {
            setDepartment(ALL);
            setLocation(ALL);
          }}
          className="h-12 rounded-xl border border-ink/20 px-5 text-sm font-semibold text-ink transition hover:border-gold-400/60 hover:bg-gold-400/10"
        >
          Reset
        </button>
      </div>

      <p aria-live="polite" className="mt-6 text-sm font-semibold text-muted">
        Showing <span className="text-ink">{shown.length}</span> open position{shown.length === 1 ? "" : "s"}
      </p>

      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {shown.map((job) => (
          <li key={job.id}>
            <a
              href={job.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex h-full flex-col p-5 transition hover:-translate-y-1 hover:ring-brand-500/50 sm:p-6 ${lightCard}`}
            >
              <span className="text-xs font-semibold tracking-wide text-brand-700 uppercase">{job.department}</span>
              <span className="mt-2 flex items-start justify-between gap-3 font-display text-lg leading-snug font-bold text-ink">
                {job.title}
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-surface-muted text-brand-700 transition group-hover:bg-gold-400 group-hover:text-brand-950">
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </span>
              <span className="mt-auto flex flex-wrap gap-2 pt-4 text-xs font-medium text-muted">
                {[
                  { glyph: "globe" as const, text: job.location },
                  { glyph: "clock" as const, text: job.type },
                  { glyph: "award" as const, text: job.experience },
                ].map((m) => (
                  <span key={m.glyph} className="inline-flex items-center gap-1.5 rounded-full bg-surface-muted px-3 py-1.5">
                    <Glyph name={m.glyph} className="size-3.5 text-brand-700" />
                    {m.text}
                  </span>
                ))}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
