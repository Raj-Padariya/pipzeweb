"use client";

import { useEffect, useState } from "react";
import { Glyph } from "@/components/art/Art";
import { lightCard } from "@/components/inner/FundingFeesArt";
import { cryptoDepositOptions } from "@/content/funding-payment-options";
import { links } from "@/content/site";

type RateEntry = { rate: number; updated: string; live: boolean };

const inputClass =
  "min-h-12 w-full rounded-xl border border-line bg-white px-4 font-mono text-lg text-ink transition focus:border-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700/30";

const timeNow = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

// Same source as the live page: CoinGecko's public price endpoint, falling back to the live page's fixed rates.
export function CryptoArrivalCalculator() {
  const [optionId, setOptionId] = useState<string>(cryptoDepositOptions[0].id);
  const [amount, setAmount] = useState(100);
  const [side, setSide] = useState<"crypto" | "usd">("crypto");
  const [rates, setRates] = useState<Record<string, RateEntry>>({});

  const option = cryptoDepositOptions.find((o) => o.id === optionId) ?? cryptoDepositOptions[0];
  const entry = rates[option.apiId];

  useEffect(() => {
    if (rates[option.apiId]) return;
    const controller = new AbortController();
    fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${option.apiId}&vs_currencies=usd`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data: Record<string, { usd?: number }>) => {
        const rate = data[option.apiId]?.usd;
        if (!rate) throw new Error("Rate not found");
        setRates((prev) => ({ ...prev, [option.apiId]: { rate, updated: timeNow(), live: true } }));
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.warn(`Using fallback ${option.apiId} rate`, error);
        setRates((prev) => ({ ...prev, [option.apiId]: { rate: option.fallbackRate, updated: "--", live: false } }));
      });
    return () => controller.abort();
  }, [option.apiId, option.fallbackRate, rates]);

  const rate = entry?.rate ?? option.fallbackRate;
  const cryptoAmount = side === "crypto" ? amount : amount / rate;
  const usdAmount = side === "usd" ? amount : amount * rate;
  const display = (value: number, digits: number) => (Number.isFinite(value) ? Number(value.toFixed(digits)) : "");

  const status = !entry ? "Loading live rates..." : entry.live ? "Live rates loaded" : "Using fallback rates";

  return (
    <div className={`p-6 sm:p-8 ${lightCard}`}>
      <label className="block text-xs font-bold tracking-[0.14em] text-muted uppercase">
        Select Payment Method
        <select
          value={optionId}
          onChange={(e) => setOptionId(e.target.value)}
          className={`${inputClass} mt-2 font-sans text-base font-semibold tracking-normal normal-case`}
        >
          {cryptoDepositOptions.map((o) => (
            <option key={o.id} value={o.id}>
              {o.name}
            </option>
          ))}
        </select>
      </label>

      <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-muted" aria-live="polite">
        <span aria-hidden className={`size-2 rounded-full ${!entry ? "animate-pulse bg-gold-400" : entry.live ? "bg-emerald-500" : "bg-rose-500"}`} />
        {status}
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <label className="block text-sm font-semibold text-ink">
          {option.symbol}
          <input
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            value={display(cryptoAmount, 8)}
            onChange={(e) => {
              setSide("crypto");
              setAmount(e.target.valueAsNumber);
            }}
            className={`${inputClass} mt-1.5`}
          />
        </label>
        <span aria-hidden className="mx-auto grid size-10 place-items-center rounded-full bg-gold-400 text-brand-950">
          <Glyph name="swap" className="size-5" />
        </span>
        <label className="block text-sm font-semibold text-ink">
          USD
          <input
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            value={display(usdAmount, 2)}
            onChange={(e) => {
              setSide("usd");
              setAmount(e.target.valueAsNumber);
            }}
            className={`${inputClass} mt-1.5`}
          />
        </label>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-surface-muted px-4 py-3 text-sm">
        <span className="font-semibold text-ink tabular-nums">
          1 {option.symbol} = {rate.toLocaleString("en-US", { maximumFractionDigits: 4 })} USD
        </span>
        <span className="text-xs text-muted">Last updated: {entry?.updated ?? "--"}</span>
      </div>

      <a
        href={links.login}
        className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-gold-400 px-5 font-semibold text-brand-950 transition hover:-translate-y-0.5 hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
      >
        Deposit to Your Account
      </a>
    </div>
  );
}
