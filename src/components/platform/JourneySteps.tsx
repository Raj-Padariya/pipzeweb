"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { JourneyStep } from "@/content/platform-app";

type JourneyStepsProps = {
  steps: JourneyStep[];
  /** "phone" shows tall app screenshots, "laptop" shows wide browser shots. */
  device?: "phone" | "laptop";
};

export function JourneySteps({ steps, device = "phone" }: JourneyStepsProps) {
  const [active, setActive] = useState(0);
  const step = steps[active];
  const isPhone = device === "phone";

  return (
    <div className={`mt-12 grid gap-8 lg:items-center ${isPhone ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"}`}>
      <div role="tablist" aria-label="Steps" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {steps.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.title}
              type="button"
              role="tab"
              id={`journey-tab-${device}-${i}`}
              aria-selected={selected}
              aria-controls={`journey-panel-${device}`}
              onClick={() => setActive(i)}
              className={`flex min-h-12 shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                selected ? "border-brand-700 bg-brand-700 text-white shadow-lg shadow-brand-700/20" : "border-line bg-white text-ink hover:border-brand-700/30"
              }`}
            >
              <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${selected ? "bg-gold-400 text-ink" : "bg-surface-muted text-brand-700"}`}>
                {i + 1}
              </span>
              <span className="whitespace-nowrap">{s.title}</span>
            </button>
          );
        })}
      </div>

      <div
        id={`journey-panel-${device}`}
        role="tabpanel"
        aria-labelledby={`journey-tab-${device}-${active}`}
        className={`relative mx-auto w-full ${isPhone ? "max-w-[15rem]" : "max-w-2xl"}`}
      >
        <div aria-hidden className="absolute inset-x-[-12%] top-[12%] bottom-[-4%] -z-10 rounded-[48px] bg-[linear-gradient(160deg,rgb(95_37_158/0.12),rgb(253_206_42/0.14))]" />
        <Image
          key={step.image}
          src={step.image}
          alt={step.title}
          width={step.width}
          height={step.height}
          className="h-auto w-full motion-safe:animate-[platform-shot-in_0.45s_ease-out]"
        />
      </div>

      <div key={active} className={`motion-safe:animate-[platform-shot-in_0.4s_ease-out] ${isPhone ? "" : "lg:col-span-2 lg:mx-auto lg:max-w-2xl lg:text-center"}`}>
        <p className="font-display text-5xl font-bold text-brand-700/15">{String(active + 1).padStart(2, "0")}</p>
        <h3 className="mt-1 font-display text-2xl font-bold text-ink">{step.title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
        <Link
          href={step.href}
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-gold-400 px-5 text-sm font-bold tracking-wide text-ink uppercase transition hover:bg-gold-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
        >
          {step.cta}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-4" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
