"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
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

const CYCLE_MS = 2800;

export function AwardBand() {
  const [active, setActive] = useState(0);
  // Cards take turns lighting up until the visitor picks one.
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % awards.length), CYCLE_MS);
    return () => window.clearInterval(id);
  }, [autoplay]);

  return (
    <Section tone="light">
      <SectionHeading
        label="Award-winning broker"
        title={
          <>
            Awarded For <span>Fastest Withdrawals Processing</span> in forex trading market easy deposit, instant access!
          </>
        }
        text="No delays, no confusion. Simple, straightforward, and quickest deposits & withdrawals. Fund your trading account with a click via wire transfer or credit card."
      />

      <Reveal delay={120}>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {awards.map(({ src, name }, i) => {
            const selected = i === active;
            return (
              <button
                key={src}
                type="button"
                aria-pressed={selected}
                aria-label={`Withdraw with ${name}`}
                onClick={() => {
                  setAutoplay(false);
                  setActive(i);
                }}
                className={`group relative flex items-center gap-3 overflow-hidden rounded-2xl border bg-white p-3 text-left transition duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 sm:gap-4 sm:p-4 ${
                  selected
                    ? "-translate-y-1 border-gold-400 shadow-[0_18px_40px_-22px_rgb(95_37_158/0.55)]"
                    : "border-line hover:border-brand-700/30"
                }`}
              >
                {/* Progress bar along the bottom while this card is the highlighted one. */}
                {selected && autoplay && (
                  <span
                    aria-hidden
                    key={active}
                    className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gold-400 motion-reduce:hidden"
                    style={{ animation: `row-progress ${CYCLE_MS}ms linear both` }}
                  />
                )}
                <span
                  className={`relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl transition duration-500 sm:size-14 ${
                    selected ? "bg-gradient-to-br from-brand-600 to-brand-900" : "bg-brand-950/90"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 -left-full w-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-[left] duration-700 ${selected ? "left-full" : ""}`}
                  />
                  <Image src={src} alt="" width={56} height={56} className={`relative h-auto max-h-8 w-auto max-w-10 object-contain transition duration-500 sm:max-h-9 sm:max-w-12 ${selected ? "scale-110" : "opacity-80"}`} />
                </span>
                <span className="min-w-0">
                  <span className={`block text-[10px] font-bold tracking-[0.16em] uppercase ${selected ? "text-brand-700" : "text-muted"}`}>Fast withdrawals via</span>
                  <span className="mt-0.5 block font-display text-sm font-bold text-ink sm:text-base">{name}</span>
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <dl className="mt-10 grid grid-cols-2 rounded-2xl border border-line bg-surface-muted lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col-reverse justify-end px-5 py-6 sm:px-6 ${i > 0 ? "lg:border-l lg:border-line" : ""} ${i % 2 === 1 ? "max-lg:border-l max-lg:border-line" : ""} ${i > 1 ? "max-lg:border-t max-lg:border-line" : ""}`}
          >
            <dt className="mt-1 max-w-[16rem] text-sm leading-relaxed text-muted">{stat.label}</dt>
            <dd className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {stat.value}
              <span className="text-brand-700">{stat.accent}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
