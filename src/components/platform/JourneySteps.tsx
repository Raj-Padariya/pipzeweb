"use client";

import Link from "next/link";
import { useState } from "react";
import { AppScreen, PhoneMock, ScreenMock } from "@/components/platform/PlatformArt";
import type { JourneyStep } from "@/content/platform-app";

type JourneyStepsProps = {
  steps: JourneyStep[];
  /** "phone" shows a drawn app screen in a phone, "laptop" shows the wide web-app layout. */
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
              className={`flex min-h-12 shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-left text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${
                selected
                  ? "bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] text-white shadow-[0_18px_40px_-20px_rgb(61_23_102/0.6)]"
                  : "bg-white text-ink ring-1 ring-brand-300/40 hover:-translate-y-0.5"
              }`}
            >
              <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${selected ? "bg-gold-400 text-brand-950" : "bg-brand-700/10 text-brand-700"}`}>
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
        <div aria-hidden className="absolute inset-x-[-12%] top-[12%] bottom-[-4%] -z-10 rounded-[3rem] bg-[linear-gradient(160deg,rgb(95_37_158/0.12),rgb(253_206_42/0.14))]" />
        <div key={active} role="img" aria-label={step.title} className="motion-safe:animate-[platform-shot-in_0.45s_ease-out]">
          {isPhone ? (
            <PhoneMock>
              <AppScreen kind={step.screen} />
            </PhoneMock>
          ) : (
            <ScreenMock kind="laptop" title="Pipze Web Trader">
              <AppScreen kind={step.screen} wide />
            </ScreenMock>
          )}
        </div>
      </div>

      <div key={active} className={`motion-safe:animate-[platform-shot-in_0.4s_ease-out] ${isPhone ? "" : "lg:col-span-2 lg:mx-auto lg:max-w-2xl lg:text-center"}`}>
        <p className="font-display text-5xl font-bold text-brand-700/15">{String(active + 1).padStart(2, "0")}</p>
        <h3 className="mt-1 font-display text-2xl font-bold text-ink">{step.title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
        <Link
          href={step.href}
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-gold-400 px-6 text-sm font-bold tracking-wide text-brand-950 uppercase transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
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
