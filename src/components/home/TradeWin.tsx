"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { links, prizes } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stats = [
  { value: 1000, prefix: "$", suffix: "", label: "Max cash voucher" },
  { value: 2, prefix: "", suffix: "", label: "All-expenses trips" },
  { value: 60, prefix: "", suffix: "d", label: "Voucher validity" },
];

// Rewards: the chosen prize on a purple card, all prizes in a list beside it.
function RewardPicker() {
  const [active, setActive] = useState(0);
  const prize = prizes[active];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const target = (active + step + prizes.length) % prizes.length;
    setActive(target);
    document.getElementById(`reward-tab-${target}`)?.focus();
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div
        id="reward-stage"
        role="tabpanel"
        aria-labelledby={`reward-tab-${active}`}
        className="on-brand flex flex-col rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 p-6 ring-1 ring-gold-400/30 sm:p-8 lg:col-span-7"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="eyebrow">
            Reward {active + 1} of {prizes.length}
          </span>
          <span className="text-sm font-semibold text-gold-400">Trade &amp; Win</span>
        </div>
        <div key={prize.label} className="mt-6 grid animate-pass-in items-center gap-6 sm:grid-cols-[auto_1fr] motion-reduce:animate-none">
          <Image
            src={prize.image}
            alt={prize.label}
            width={420}
            height={420}
            className="aspect-square w-full max-w-[16rem] rounded-[1.5rem] bg-white object-cover"
          />
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-white/60 uppercase">You can win</p>
            <p className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">{prize.label}</p>
          </div>
        </div>
        {/* Indicative-figure strip */}
        <dl className="mt-8 grid grid-cols-3 divide-x divide-white/12 rounded-2xl bg-brand-950/50 py-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse px-3 text-center sm:px-4">
              <dt className="mt-1 text-xs text-white/70">{stat.label}</dt>
              <dd>
                <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} className="block font-display text-2xl font-bold text-gold-400 sm:text-3xl" />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div role="tablist" aria-label="Trade & Win rewards" aria-orientation="vertical" onKeyDown={onKeyDown} className="grid grid-cols-1 gap-1 self-start rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-2 lg:col-span-5">
        {prizes.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.label}
              id={`reward-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="reward-stage"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`flex items-center gap-4 rounded-2xl p-2.5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                selected ? "bg-white/10 ring-1 ring-gold-400/40" : "hover:bg-white/[0.06]"
              }`}
            >
              <Image src={item.image} alt="" width={96} height={96} className="size-12 shrink-0 rounded-xl object-cover" />
              <span className={`min-w-0 text-sm font-semibold sm:text-base ${selected ? "text-ink" : "text-muted"}`}>{item.label}</span>
              <span aria-hidden className={`ml-auto grid size-7 shrink-0 place-items-center rounded-full ${selected ? "bg-gold-400 text-brand-950" : "text-brand-700"}`}>
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 3.5 10.5 8 6 12.5" />
                </svg>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function TradeWin() {
  return (
    <Section tone="dark">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          label="Trade & Win"
          title={
            <>
              Trade more. <span>Win more.</span>
            </>
          }
          text="Every lot you trade unlocks real rewards instant cash vouchers, Pipze merch, and fully-paid trips to Goa & Thailand. Automatically credited as you hit each milestone."
        />
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={links.tradeAndWinStart} className="rounded-full">
            Get Started Now
          </ButtonLink>
          <ButtonLink href={links.tradeAndWin} variant="outline" className="rounded-full">
            See all rewards
          </ButtonLink>
        </div>
      </div>

      <Reveal delay={120} className="mt-12">
        <RewardPicker />
      </Reveal>
    </Section>
  );
}
