"use client";

import { useEffect, useRef, useState } from "react";

const START_TENTHS = 10;

// Gaps between ticks grow, so the spread "tightens" fast at first and settles slowly onto 0.0.
const tickGap = (step: number) => 60 + step * step * 5;

// "Spreads from 0.0": ticks down 1.0 → 0.0 each time it scrolls into view, every digit dropping in, then a gold flash on landing.
export function SpreadCountdown() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [tenths, setTenths] = useState(0);
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timers: number[] = [];
    let running = false;
    let armed = true;
    const run = () => {
      running = true;
      armed = false;
      setLanded(false);
      setTenths(START_TENTHS);
      let at = 250;
      for (let step = 1; step <= START_TENTHS; step++) {
        at += tickGap(step);
        const value = START_TENTHS - step;
        timers.push(window.setTimeout(() => setTenths(value), at));
      }
      timers.push(
        window.setTimeout(() => {
          setLanded(true);
          running = false;
          timers = [];
        }, at + 60),
      );
    };

    // A count in progress always finishes (the Reveal slide-in can briefly report the panel as out of view);
    // it replays only after the panel has properly left the viewport and come back.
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
  }, []);

  const whole = Math.floor(tenths / 10);
  const fraction = tenths % 10;

  return (
    <p ref={ref} className="relative font-display text-6xl leading-none font-bold text-gold-400 tabular-nums">
      <span className="sr-only">0.0</span>
      <span aria-hidden className={`relative inline-flex ${landed ? "animate-spread-land" : ""}`}>
        <RollingDigit value={whole} />
        .
        <RollingDigit value={fraction} />
        {/* A ring bursts out when the count lands on 0.0. */}
        {landed && (
          <span className="pointer-events-none absolute inset-[-0.15em] animate-ring-ping rounded-2xl border-2 border-gold-400 opacity-0 [animation-fill-mode:forwards] [animation-iteration-count:1]" />
        )}
      </span>
    </p>
  );
}

// One digit slot: the new value crashes in from above while the previous one falls out below, clipped to the slot.
export function RollingDigit({ value }: { value: number }) {
  const [slot, setSlot] = useState({ value, previous: null as number | null, change: 0 });
  if (slot.value !== value) {
    setSlot({ value, previous: slot.value, change: slot.change + 1 });
  }

  return (
    <span className="relative -my-[0.12em] inline-block overflow-hidden py-[0.12em]">
      <span key={`in-${slot.change}`} className={`block ${slot.change ? "animate-digit-in" : ""}`}>
        {slot.value}
      </span>
      {slot.previous !== null && (
        <span key={`out-${slot.change}`} className="absolute inset-x-0 top-[0.12em] block animate-digit-out">
          {slot.previous}
        </span>
      )}
    </span>
  );
}
