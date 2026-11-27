"use client";

import { useEffect, useRef, useState } from "react";
import { RollingDigit } from "./SpreadCountdown";

const TICKS = 10;

// Gaps grow from ~0.12s to ~0.42s (about 2.4s in all), so the count races up and the last drops land slowly enough to read.
const tickGap = (step: number) => 120 + step * step * 3;

// "$500": counts 0 → 500 each time it scrolls into view, every digit dropping in from above like the spread counter.
export function RollingAmount({ value, className = "" }: { value: string; className?: string }) {
  const match = /^(\D*)(\d+)(\D*)$/.exec(value);
  const target = match ? Number(match[2]) : 0;
  const ref = useRef<HTMLParagraphElement>(null);
  const [current, setCurrent] = useState(target);
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || target === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timers: number[] = [];
    let running = false;
    let armed = true;
    const run = () => {
      running = true;
      armed = false;
      setLanded(false);
      setCurrent(0);
      let at = 150;
      for (let step = 1; step <= TICKS; step++) {
        at += tickGap(step);
        const next = Math.round((target * step) / TICKS);
        timers.push(window.setTimeout(() => setCurrent(next), at));
      }
      timers.push(
        window.setTimeout(() => {
          setLanded(true);
          running = false;
          timers = [];
        }, at + 60),
      );
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && armed && !running) run();
        else if (!entry.isIntersecting && !running) armed = true;
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      timers.forEach(window.clearTimeout);
    };
  }, [target]);

  if (!match) return <p className={className}>{value}</p>;

  const [, prefix, , suffix] = match;
  const digits = String(current).split("");

  return (
    <p ref={ref} className={`tabular-nums ${className}`}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className={`inline-flex ${landed ? "animate-spread-land" : ""}`}>
        {prefix}
        {/* Keyed from the right so the ones digit keeps its slot while new leading digits appear. */}
        {digits.map((digit, i) => (
          <RollingDigit key={digits.length - 1 - i} value={Number(digit)} />
        ))}
        {suffix}
      </span>
    </p>
  );
}
