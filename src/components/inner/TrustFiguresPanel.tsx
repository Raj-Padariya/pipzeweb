"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { responsiveExperience, trustFigures } from "@/content/funding-why-choose";

const DURATION_MS = 1400;

// Why choose Pipze hero: the live page's key figures counting up, plus the regulator badge and device icons.
export function TrustFiguresPanel() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = reduceMotion ? 1 : Math.min(1, (now - start) / DURATION_MS);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="glass animate-pass-in rounded-[28px] border border-line p-6 sm:p-7">
      <div className="flex items-center gap-3 rounded-2xl bg-brand-700 p-4 text-white">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/15 font-mono text-xs font-bold">CIMA</span>
        <p className="text-sm leading-snug">
          <span className="font-semibold">Regulated by the Cayman Islands Monetary Authority</span>
        </p>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2">
        {trustFigures.map((f) => (
          <div key={f.label} className="rounded-2xl border border-line bg-white p-3 text-center">
            <dt className="sr-only">{f.label}</dt>
            <dd className="font-display text-2xl font-bold text-ink tabular-nums sm:text-3xl">
              {Math.round(f.value * progress).toLocaleString("en-US")}
              {f.suffix}
            </dd>
            <dd aria-hidden className="mt-1 text-[11px] leading-tight text-muted sm:text-xs">
              {f.label}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 rounded-2xl border border-line bg-white p-4">
        <p className="text-xs font-semibold text-muted">Trade on every screen</p>
        <ul className="mt-3 grid grid-cols-4 gap-2">
          {responsiveExperience.devices.map((d, i) => (
            <li
              key={d.name}
              style={{ animationDelay: `${300 + i * 120}ms` }}
              className="animate-pass-in flex flex-col items-center gap-1.5 rounded-xl bg-surface-muted px-1 py-3 transition hover:-translate-y-0.5 hover:bg-brand-700/10"
            >
              <Image src={`/images/funding/why-choose/${d.file}`} alt="" width={d.width} height={d.height} className="h-7 w-auto" />
              <span className="text-[11px] font-semibold text-ink">{d.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
