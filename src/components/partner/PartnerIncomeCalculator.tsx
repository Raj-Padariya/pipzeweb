"use client";

import { useId, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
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
      <div className="rounded-[28px] border border-line bg-white p-7 sm:p-9">
        <div className="flex items-end justify-between gap-4">
          <label htmlFor={sliderId} className="text-sm font-semibold text-ink">
            Monthly Active Clients
          </label>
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

      <div className="relative isolate flex flex-col justify-between overflow-hidden rounded-[28px] bg-brand-950 p-7 text-white sm:p-9">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(20rem_14rem_at_0%_0%,rgb(95_37_158/0.75),transparent_70%),radial-gradient(16rem_12rem_at_100%_100%,rgb(253_206_42/0.2),transparent_70%)]"
        />
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-gold-400 uppercase">Your income per month</p>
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
