"use client";

import { useId, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { Ribbons } from "@/components/home5/Platforms";
import { IconTile } from "@/components/academy/AcademyArt";
import { links } from "@/content/site";
import { earningFactors, incomeCalculator } from "@/content/partner";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function PartnerIncomeCalculator() {
  const [clients, setClients] = useState(incomeCalculator.initial);
  const sliderId = useId();
  const income = clients * incomeCalculator.perClient;
  const fillPercent = ((clients - incomeCalculator.min) / (incomeCalculator.max - incomeCalculator.min)) * 100;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
      <div className="rounded-[1.75rem] bg-white p-7 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] ring-1 ring-brand-300/40 sm:p-9">
        <div className="flex items-end justify-between gap-4">
          <div className="flex items-center gap-4">
            <IconTile name="users" />
            <label htmlFor={sliderId} className="text-sm font-semibold text-ink">
              Monthly Active Clients
            </label>
          </div>
          <output htmlFor={sliderId} className="font-display text-4xl font-bold text-brand-700 tabular-nums">
            {clients}
          </output>
        </div>
        <input
          id={sliderId}
          type="range"
          min={incomeCalculator.min}
          max={incomeCalculator.max}
          value={clients}
          onChange={(event) => setClients(Number(event.target.value))}
          className="mt-6 h-2 w-full cursor-pointer appearance-none rounded-full accent-brand-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700"
          style={{ background: `linear-gradient(to right, var(--color-brand-700) ${fillPercent}%, var(--color-line) ${fillPercent}%)` }}
        />
        <div aria-hidden className="mt-3 flex justify-between text-xs font-medium text-muted tabular-nums">
          {incomeCalculator.ticks.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>

        <p className="mt-8 text-sm font-semibold text-ink">Your actual earnings depend on:</p>
        <ul className="mt-3 space-y-2">
          {earningFactors.map((factor) => (
            <li key={factor} className="flex items-center gap-2.5 text-sm text-muted">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-gold-400" />
              {factor}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative isolate flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] p-7 text-white shadow-[0_30px_50px_-28px_rgb(42_15_80/0.85)] sm:p-9">
        <Ribbons id="partner-income" tone="dark" className="inset-0 h-full w-full" />
        <PipzeMark className="pointer-events-none absolute -right-8 -bottom-10 -z-10 size-44 text-white/[0.07]" />
        <div>
          <IconTile name="coins" tone="dark" />
          <p className="mt-6 text-xs font-bold tracking-[0.16em] text-gold-400 uppercase">Your income per month</p>
          <p aria-live="polite" className="mt-4 font-display text-5xl font-bold tabular-nums">
            {usd.format(income)}
          </p>
          <p className="mt-2 text-sm text-white/70">Estimated monthly income</p>
          <p className="mt-6 text-sm leading-relaxed text-white/70">Starts from $100 and scales up with your performance.</p>
        </div>
        <ButtonLink href={links.register} size="lg" className="mt-8 self-start">
          Become a partner
        </ButtonLink>
      </div>
    </div>
  );
}
