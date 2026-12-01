"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { links } from "@/content/site";
import { accountTiers, comparisonAccounts, comparisonRows } from "@/content/trading-accounts";

// Each question maps a trader's situation to the live account built for it.
const needs = [
  { label: "I'm new to trading", account: "Standard" },
  { label: "I want the tightest spreads", account: "ECN" },
  { label: "I trade large volumes", account: "Pro" },
  { label: "I want to start small", account: "Cent" },
  { label: "I can't pay or receive swaps", account: "Swap-Free" },
] as const;

const specLabels = ["Minimum Deposit", "Spreads", "Maximum Leverage", "Commission"] as const;

function specsFor(account: string) {
  const column = comparisonAccounts.findIndex((name) => name.toLowerCase() === account.toLowerCase());
  return specLabels.map((label) => ({
    label,
    value: comparisonRows.find((row) => row.label === label)?.values[column] ?? "",
  }));
}

export function AccountFinderPanel() {
  const [needIndex, setNeedIndex] = useState(0);
  const need = needs[needIndex];
  const tier = accountTiers.find((t) => t.name === need.account) ?? accountTiers[0];

  return (
    <div className="relative rounded-[28px] border border-white bg-white/90 p-6 shadow-[0_32px_64px_-32px_rgb(95_37_158/0.45)] backdrop-blur sm:p-8">
      <p className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Account finder</p>
      <h2 className="mt-1 font-display text-xl font-bold text-ink">Which account fits you?</h2>

      <div role="radiogroup" aria-label="What describes you best?" className="mt-5 flex flex-wrap gap-2">
        {needs.map((n, i) => {
          const selected = i === needIndex;
          return (
            <button
              key={n.label}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setNeedIndex(i)}
              className={`min-h-10 rounded-full border px-3.5 py-2 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                selected ? "border-brand-700 bg-brand-700 text-white" : "border-line bg-white text-ink hover:border-brand-500/40"
              }`}
            >
              {n.label}
            </button>
          );
        })}
      </div>

      <div key={tier.name} aria-live="polite" className="mt-6 animate-pass-in rounded-2xl border border-line bg-surface-muted p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-muted">{tier.level}</p>
            <p className="font-display text-2xl font-bold text-ink">{tier.name}</p>
          </div>
          <span className="rounded-full bg-gold-400 px-2.5 py-1 text-[11px] font-bold text-brand-950">{tier.tags.join(" · ")}</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{tier.text}</p>
        <dl className="mt-4 grid grid-cols-2 gap-2">
          {specsFor(tier.name).map((spec) => (
            <div key={spec.label} className="rounded-xl bg-white px-3 py-2.5">
              <dt className="text-[11px] text-muted">{spec.label}</dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ButtonLink href={links.register} className="mt-5 w-full justify-center">
        Open {tier.name} Account
      </ButtonLink>
    </div>
  );
}
