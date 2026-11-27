"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

// The live "award" artwork is the set of instant withdrawal methods.
const awards = [
  { src: "/images/award-1.webp", name: "Ethereum" },
  { src: "/images/award-2.webp", name: "USDT (Tether)" },
  { src: "/images/award-3.webp", name: "Mastercard" },
  { src: "/images/award-5.webp", name: "Visa" },
];

// Figures already stated elsewhere on the site (instruments, nav and why-choose copy).
const stats = [
  { value: "1,000", accent: "+", label: "CFD instruments across global markets" },
  { value: "0.0", accent: " pips", label: "Spreads starting from" },
  { value: "120", accent: "+", label: "Global currency pairs" },
  { value: "99.9", accent: "%", label: "Client satisfaction" },
];

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d={dir === "left" ? "M12 5 7 10l5 5" : "m8 5 5 5-5 5"} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AwardBand() {
  const [active, setActive] = useState(0);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number) => {
    const next = (index + awards.length) % awards.length;
    setActive(next);
    cardRefs.current[next]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  };

  return (
    <Section tone="dark" glow="center">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          label="Award-winning broker"
          title={
            <>
              Awarded For <span>Fastest Withdrawals Processing</span> in forex trading market easy deposit, instant access!
            </>
          }
          text="No delays, no confusion. Simple, straightforward, and quickest deposits & withdrawals. Fund your trading account with a click via wire transfer or credit card."
        />
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous award"
            onClick={() => select(active - 1)}
            className="grid size-12 place-items-center rounded-full border border-white/20 text-ink transition hover:border-gold-400 hover:text-gold-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
          >
            <Arrow dir="left" />
          </button>
          <button
            type="button"
            aria-label="Next award"
            onClick={() => select(active + 1)}
            className="grid size-12 place-items-center rounded-full bg-gold-400 text-brand-950 transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
          >
            <Arrow dir="right" />
          </button>
        </div>
      </div>

      <Reveal delay={120}>
        <div className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          {awards.map(({ src, name }, i) => {
            const selected = i === active;
            return (
              <button
                key={src}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                type="button"
                aria-pressed={selected}
                aria-label={`Withdraw with ${name}`}
                onClick={() => select(i)}
                className={`flex w-64 shrink-0 snap-center flex-col items-center rounded-[1.75rem] p-6 text-center transition duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 lg:w-auto ${
                  selected
                    ? "bg-gradient-to-b from-brand-700 to-brand-900 ring-2 ring-gold-400 lg:-translate-y-2"
                    : "border border-white/10 bg-white/[0.04] hover:border-white/25"
                }`}
              >
                <span className="grid h-44 w-full place-items-center">
                  <Image src={src} alt="" width={160} height={160} className={`h-auto max-h-40 w-auto max-w-36 object-contain transition duration-500 ${selected ? "scale-105" : "opacity-70"}`} />
                </span>
                <span className={`mt-4 text-xs font-bold tracking-[0.18em] uppercase ${selected ? "text-gold-400" : "text-muted"}`}>Fast withdrawals via</span>
                <span className="mt-1 font-display text-lg font-bold text-ink">{name}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <dl className="mt-14 grid grid-cols-2 border-t border-white/10 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div key={stat.label} className={`flex flex-col-reverse py-8 pr-4 ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""} ${i % 2 === 1 ? "max-lg:border-l max-lg:border-white/10 max-lg:pl-4" : ""}`}>
            <dt className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted">{stat.label}</dt>
            <dd className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              {stat.value}
              <span className="text-gold-400">{stat.accent}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
