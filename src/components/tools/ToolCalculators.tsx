"use client";

import { useState, type ReactNode } from "react";
import { purpleFill } from "@/components/inner/FundingFeesArt";
import { findInstrument, useToolPricing } from "@/components/tools/useToolPricing";
import { accountCurrencies, leverages, toolDisclaimer, toolInstruments } from "@/content/analysis-tools";

type Direction = "buy" | "sell";

const money = (value: number, currency: string) =>
  Number.isFinite(value) ? new Intl.NumberFormat("en-US", { style: "currency", currency, currencyDisplay: "narrowSymbol" }).format(value) : "—";

const num = (value: number, digits = 2) =>
  Number.isFinite(value) ? value.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }) : "—";

const inputClass =
  "mt-1.5 min-h-12 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink transition focus:border-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700/30";

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block text-xs font-semibold text-muted">
      {label}
      {children}
      {hint && <span className="mt-1 block text-[11px] font-normal">{hint}</span>}
    </label>
  );
}

function Select({ label, value, options, onChange }: { label: string; value: string; options: { value: string; label: string }[]; onChange: (v: string) => void }) {
  return (
    <Field label={label}>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={inputClass}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

function NumberField({ label, value, onChange, step = "any", hint }: { label: string; value: number; onChange: (v: number) => void; step?: string; hint?: string }) {
  return (
    <Field label={label} hint={hint}>
      <input
        type="number"
        inputMode="decimal"
        min={0}
        step={step}
        value={Number.isNaN(value) ? "" : value}
        onChange={(e) => onChange(e.target.valueAsNumber)}
        className={`${inputClass} font-mono tabular-nums`}
      />
    </Field>
  );
}

function DirectionToggle({ value, onChange }: { value: Direction; onChange: (v: Direction) => void }) {
  return (
    <div className="text-xs font-semibold text-muted">
      Direction
      <div role="group" aria-label="Direction" className="mt-1.5 grid min-h-12 grid-cols-2 gap-1 rounded-xl border border-line bg-surface-muted p-1">
        {(["buy", "sell"] as const).map((d) => (
          <button
            key={d}
            type="button"
            aria-pressed={value === d}
            onClick={() => onChange(d)}
            className={`rounded-lg text-sm font-bold capitalize transition focus-visible:outline-2 focus-visible:outline-brand-700 ${
              value === d ? (d === "buy" ? "bg-emerald-600 text-white" : "bg-rose-600 text-white") : "text-muted hover:bg-white hover:text-ink"
            }`}
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  );
}

const instrumentOptions = toolInstruments.map((i) => ({ value: i.symbol, label: `${i.base}/${i.quote}` }));
const currencyOptions = accountCurrencies.map((c) => ({ value: c, label: c }));
const leverageOptions = leverages.map((l) => ({ value: String(l), label: `1:${l}` }));

type ResultRow = { label: string; value: string };

function Calculator({ title, fields, headline, rows, isLive }: { title: string; fields: ReactNode; headline: { label: string; value: string; tone?: "gain" | "loss" }; rows: ResultRow[]; isLive: boolean }) {
  return (
    <div className="grid overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-brand-300/40 shadow-[0_30px_60px_-36px_rgb(61_23_102/0.45)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div className="p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-muted px-3 py-1 text-[11px] font-bold tracking-wider text-muted uppercase">
            <span className={`size-1.5 rounded-full ${isLive ? "bg-emerald-500" : "bg-gold-400"}`} />
            {isLive ? "Live prices" : "Reference prices"}
          </span>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">{fields}</div>
      </div>
      <div className={`relative isolate flex flex-col p-6 text-white sm:p-8 ${purpleFill}`}>
        <span aria-hidden className="absolute -top-20 -right-16 -z-10 size-56 rounded-full bg-gold-400/20 blur-3xl" />
        <p className="text-[11px] font-bold tracking-[0.16em] text-white/70 uppercase">{headline.label}</p>
        <p
          aria-live="polite"
          className={`mt-2 font-display text-4xl font-bold tabular-nums sm:text-5xl ${headline.tone === "gain" ? "text-emerald-300" : headline.tone === "loss" ? "text-rose-300" : "text-gold-400"}`}
        >
          {headline.value}
        </p>
        <dl className="mt-6 space-y-3 border-t border-white/10 pt-5">
          {rows.map((r) => (
            <div key={r.label} className="flex items-baseline justify-between gap-4">
              <dt className="text-sm text-white/70">{r.label}</dt>
              <dd className="text-right font-semibold tabular-nums">{r.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-auto pt-6 text-[11px] leading-relaxed text-white/55">{toolDisclaimer}</p>
      </div>
    </div>
  );
}

export function MarginCalculator() {
  const pricing = useToolPricing();
  const [symbol, setSymbol] = useState("EURUSD");
  const [currency, setCurrency] = useState("USD");
  const [leverage, setLeverage] = useState(100);
  const [lots, setLots] = useState(1);
  const [priceOverride, setPriceOverride] = useState<number | null>(null);
  const inst = findInstrument(symbol);
  const price = priceOverride ?? Number(pricing.price(symbol).toFixed(inst.digits));
  const notionalQuote = lots * inst.contract * price;
  const notional = pricing.convert(notionalQuote, inst.quote, currency);
  const margin = notional / leverage;

  return (
    <Calculator
      title="Enter your trade"
      isLive={pricing.isLive && priceOverride === null}
      fields={
        <>
          <Select
            label="Instrument"
            value={symbol}
            options={instrumentOptions}
            onChange={(v) => {
              setSymbol(v);
              setPriceOverride(null);
            }}
          />
          <Select label="Account Currency" value={currency} options={currencyOptions} onChange={setCurrency} />
          <Select label="Account Leverage" value={String(leverage)} options={leverageOptions} onChange={(v) => setLeverage(Number(v))} />
          <NumberField label="Trade Size (Lots)" value={lots} onChange={setLots} step="0.01" />
          <div className="sm:col-span-2">
            <NumberField label="Open Price (optional)" value={price} onChange={setPriceOverride} hint="Leave as is to use the current price." />
          </div>
        </>
      }
      headline={{ label: "Required Margin", value: money(margin, currency) }}
      rows={[
        { label: "Notional Value", value: money(notional, currency) },
        { label: "Contract Size", value: `${inst.contract.toLocaleString("en-US")} ${inst.base.startsWith("XA") ? "oz" : "units"}` },
        { label: "Reference Price", value: num(price, inst.digits) },
        { label: "Leverage", value: `1:${leverage}` },
      ]}
    />
  );
}

export function PipCalculator() {
  const pricing = useToolPricing();
  const [symbol, setSymbol] = useState("EURUSD");
  const [currency, setCurrency] = useState("USD");
  const [lots, setLots] = useState(1);
  const [pips, setPips] = useState(10);
  const inst = findInstrument(symbol);
  const pipValue = pricing.convert(inst.pipSize * inst.contract * lots, inst.quote, currency);

  return (
    <Calculator
      title="Enter your trade"
      isLive={pricing.isLive}
      fields={
        <>
          <Select label="Instrument" value={symbol} options={instrumentOptions} onChange={setSymbol} />
          <Select label="Account Currency" value={currency} options={currencyOptions} onChange={setCurrency} />
          <NumberField label="Trade Size (Lots)" value={lots} onChange={setLots} step="0.01" />
          <NumberField label="Number of Pips" value={pips} onChange={setPips} step="1" />
        </>
      }
      headline={{ label: "Pip Value (1 pip)", value: money(pipValue, currency) }}
      rows={[
        { label: "Total Value", value: money(pipValue * pips, currency) },
        { label: "Pip Size", value: String(inst.pipSize) },
        { label: "Contract Size", value: inst.contract.toLocaleString("en-US") },
        { label: "Current Price", value: num(pricing.price(symbol), inst.digits) },
      ]}
    />
  );
}

const TARGET_PIPS = 50;

export function ProfitCalculator() {
  const pricing = useToolPricing();
  const [symbol, setSymbol] = useState("EURUSD");
  const [currency, setCurrency] = useState("USD");
  const [direction, setDirection] = useState<Direction>("buy");
  const [lots, setLots] = useState(1);
  const [openOverride, setOpenOverride] = useState<number | null>(null);
  const [closeOverride, setCloseOverride] = useState<number | null>(null);
  const inst = findInstrument(symbol);
  const sign = direction === "buy" ? 1 : -1;
  const open = openOverride ?? Number(pricing.price(symbol).toFixed(inst.digits));
  const close = closeOverride ?? Number((open + sign * TARGET_PIPS * inst.pipSize).toFixed(inst.digits));
  const move = (close - open) * sign;
  const profit = pricing.convert(move * inst.contract * lots, inst.quote, currency);
  const pipValue = pricing.convert(inst.pipSize * inst.contract * lots, inst.quote, currency);

  return (
    <Calculator
      title="Order details"
      isLive={pricing.isLive && openOverride === null}
      fields={
        <>
          <Select
            label="Symbol"
            value={symbol}
            options={instrumentOptions}
            onChange={(v) => {
              setSymbol(v);
              setOpenOverride(null);
              setCloseOverride(null);
            }}
          />
          <Select label="Account Currency" value={currency} options={currencyOptions} onChange={setCurrency} />
          <NumberField label="Volume, lots" value={lots} onChange={setLots} step="0.01" />
          <DirectionToggle value={direction} onChange={setDirection} />
          <NumberField label="Open Price" value={open} onChange={setOpenOverride} />
          <NumberField label="Close Price" value={close} onChange={setCloseOverride} />
        </>
      }
      headline={{ label: "Profit / Loss", value: money(profit, currency), tone: profit > 0 ? "gain" : profit < 0 ? "loss" : undefined }}
      rows={[
        { label: "Pips", value: num(move / inst.pipSize, 1) },
        { label: "Pip Value", value: money(pipValue, currency) },
        { label: "Position", value: `${num(lots)} lots · ${direction === "buy" ? "Buy" : "Sell"}` },
      ]}
    />
  );
}
