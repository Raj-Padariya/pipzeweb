"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { whyChoose } from "@/content/site";
import { IconMedal } from "@/components/ui/IconMedal";

// Badge text for the advantages whose own copy states a figure (keyed by whyChoose index); the rest show their icon.
const badges: Record<number, string> = {
  0: "0.0 Pips",
  4: "100% STP",
  6: "24/7",
  7: "99.9%",
};

const CYCLE_MS = 3200;

// Desktop bento: four tiles across the top, two down each side, the spotlight filling the 2x2 middle.
const TILE_PLACE = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-2 lg:row-start-1",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-4 lg:row-start-1",
  "lg:col-start-1 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-4 lg:row-start-2",
  "lg:col-start-4 lg:row-start-3",
];

function TileIcon({ icon, large = false }: { icon: string; large?: boolean }) {
  return (
    <IconMedal className={large ? "size-16" : "size-11"}>
      <Image src={icon} alt="" width={28} height={28} className={`relative object-contain brightness-0 invert ${large ? "size-7" : "size-5"}`} />
    </IconMedal>
  );
}

// Why Choose as a bento: the eight advantages ring a central spotlight that plays through them; pointing at a tile
// puts that one in the spotlight.
export function WhyChooseGrid() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const item = whyChoose[active];
  const badge = badges[active];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % whyChoose.length), CYCLE_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div onPointerLeave={() => setPaused(false)} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_1fr_1fr] lg:gap-4">
      {/* Spotlight */}
      <div className="relative overflow-hidden rounded-[1.75rem] p-px sm:col-span-2 lg:col-start-2 lg:row-span-2 lg:row-start-2">
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 -mt-[40rem] -ml-[40rem] size-[80rem] animate-[hero-orbit_6s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,rgb(253_206_42/0.95)_50deg,transparent_120deg,transparent_180deg,rgb(133_71_194/0.9)_230deg,transparent_300deg)] motion-reduce:animate-none"
        />
        <div aria-live="polite" className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[calc(1.75rem-1px)] bg-[radial-gradient(28rem_20rem_at_50%_30%,rgb(95_37_158/0.75),#140822_75%)] px-6 py-10 text-center sm:px-10">
          <span aria-hidden className="absolute inset-0 bg-[radial-gradient(circle,rgb(255_255_255/0.07)_1px,transparent_1px)] bg-[size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
          {/* Light logo straight on the dark card (as in the footer), with a soft glow and a gold rule instead of a white pill. */}
          <div className="relative flex flex-col items-center">
            <span aria-hidden className="absolute top-1/2 left-1/2 h-12 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-400/30 blur-2xl" />
            <Image src="/images/logo.svg" alt="Pipze" width={183} height={44} className="relative h-8 w-auto drop-shadow-[0_4px_18px_rgb(176_136_238/0.45)] sm:h-9" />
            <span aria-hidden className="relative mt-4 h-px w-24 bg-gradient-to-r from-transparent via-gold-400/80 to-transparent" />
          </div>

          <div key={item.title} className="relative mt-7 flex animate-pass-in flex-col items-center motion-reduce:animate-none">
            {badge ? (
              <span className="animate-text-shine bg-[linear-gradient(100deg,#fdce2a_0%,#fdce2a_35%,#fff6c9_50%,#fdce2a_65%,#fdce2a_100%)] bg-[length:200%_100%] bg-clip-text font-display text-5xl leading-none font-black text-transparent sm:text-6xl">
                {badge}
              </span>
            ) : (
              <TileIcon icon={item.icon} large />
            )}
            <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">{item.title}</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70 sm:text-base">{item.text}</p>
          </div>

          {/* Progress dots, one per advantage. */}
          <div className="relative mt-8 flex gap-1.5">
            {whyChoose.map((w, i) => (
              <span key={w.title} className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${i === active ? "w-8 bg-white/15" : "w-1.5 bg-white/25"}`}>
                {i === active && (
                  <span
                    key={`${active}-${paused}`}
                    className="absolute inset-0 origin-left bg-gold-400"
                    style={paused ? undefined : { animation: `row-progress ${CYCLE_MS}ms linear both` }}
                  />
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tiles */}
      {whyChoose.map((w, i) => {
        const selected = i === active;
        return (
          <button
            key={w.title}
            type="button"
            aria-pressed={selected}
            onPointerEnter={() => {
              setPaused(true);
              setActive(i);
            }}
            onFocus={() => {
              setPaused(true);
              setActive(i);
            }}
            onClick={() => setActive(i)}
            className={`group relative flex items-center gap-4 overflow-hidden rounded-[1.25rem] border p-4 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 lg:flex-col lg:items-start lg:p-5 ${TILE_PLACE[i]} ${
              selected
                ? "border-gold-400/70 bg-gold-400/[0.08] shadow-[0_0_40px_-14px_rgb(253_206_42/0.7)]"
                : "border-white/10 bg-white/[0.03] hover:border-white/25"
            }`}
          >
            {selected && <span aria-hidden className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold-300 to-transparent" />}
            {badges[i] ? (
              <span className={`grid h-11 min-w-11 shrink-0 place-items-center rounded-full border px-2.5 text-xs font-bold transition ${selected ? "border-gold-400 bg-gold-400 text-brand-950" : "border-gold-400/60 text-gold-400"}`}>
                {badges[i]}
              </span>
            ) : (
              <TileIcon icon={w.icon} />
            )}
            <span className="min-w-0">
              <span className={`block font-display text-base font-bold transition-colors ${selected ? "text-gold-300" : "text-white"}`}>{w.title}</span>
              <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-white/55 lg:text-[13px]">{w.text}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
