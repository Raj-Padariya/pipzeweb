"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Glyph } from "@/components/art/Art";
import { Tile, lightCard, purpleFill } from "@/components/inner/FundingFeesArt";
import { useMarketData, type Quote } from "@/components/market/MarketDataProvider";
import { calculatorTabs, readCalculatorTab, selectCalculatorTab, subscribeCalculatorTab, type CalculatorTabId } from "@/components/inner/calculator-tabs";
import { swapExamples } from "@/content/fees-swap-rates";

const ACCOUNT_CURRENCIES = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "NZD"];
const LEVERAGES = [1, 10, 50, 100, 200, 500, 1000];
const RATE_SYMBOLS = ["EURUSD", "GBPUSD", "USDJPY", "GBPJPY", "EURAUD"];
const CURRENCY_TERMS = ["British Pound (GBP)", "Japanese Yen (JPY)", "Indian Rupee (INR)", "US Dollar (USD)", "Euro (EUR)"];
const FIB_LEVELS = [0.236, 0.382, 0.5, 0.618, 0.764];

type AssetClass = "forex" | "metals";
type Position = "buy" | "sell";

// Only instruments with a standard contract size are offered, so every result is computed, never guessed.
function spec(symbol: string) {
  const isGold = symbol === "XAUUSD";
  const quoteCcy = symbol.slice(3, 6);
  return {
    base: symbol.slice(0, 3),
    quote: quoteCcy,
    contract: isGold ? 100 : 100_000,
    pipSize: isGold || quoteCcy === "JPY" ? 0.01 : 0.0001,
  };
}

const mid = (q: Quote) => (q.bid + q.ask) / 2;

function useCalculatorData() {
  const { quotes, status } = useMarketData();
  const byName = new Map(quotes.map((q) => [q.name, q]));

  const convert = (amount: number, from: string, to: string): number | null => {
    if (from === to) return amount;
    const direct = byName.get(from + to);
    if (direct) return amount * mid(direct);
    const inverse = byName.get(to + from);
    if (inverse) return amount / mid(inverse);
    if (from !== "USD" && to !== "USD") {
      const usd = convert(amount, from, "USD");
      return usd === null ? null : convert(usd, "USD", to);
    }
    return null;
  };

  const symbols = (asset: AssetClass) =>
    asset === "metals"
      ? quotes.filter((q) => q.name === "XAUUSD").map((q) => q.name)
      : quotes.filter((q) => q.category === "currency" && /^[A-Z]{6}$/.test(q.name)).map((q) => q.name);

  return { quotes, status, byName, convert, symbols };
}

type CalcData = ReturnType<typeof useCalculatorData>;

const fmt = (value: number | null, currency?: string, digits = 2) =>
  value === null || !Number.isFinite(value)
    ? "—"
    : `${value.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}${currency ? ` ${currency}` : ""}`;

const inputClass =
  "mt-1.5 min-h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink transition focus:border-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700/30";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-xs font-semibold text-muted">
      {label}
      {children}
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

function NumberInput({ label, value, onChange, step = "any", min = 0 }: { label: string; value: number; onChange: (v: number) => void; step?: string; min?: number }) {
  return (
    <Field label={label}>
      <input type="number" inputMode="decimal" min={min} step={step} value={Number.isNaN(value) ? "" : value} onChange={(e) => onChange(e.target.valueAsNumber)} className={`${inputClass} font-mono`} />
    </Field>
  );
}

const toOptions = (values: (string | number)[], suffix = "") => values.map((v) => ({ value: String(v), label: `${v}${suffix}` }));

function Results({ rows, title = "Result" }: { rows: { label: string; value: string; highlight?: boolean }[]; title?: string }) {
  return (
    <div className={`rounded-[1.5rem] p-6 text-white ${purpleFill}`}>
      <p className="text-[11px] font-bold tracking-[0.16em] text-white/70 uppercase">{title}</p>
      <dl className="mt-4 space-y-3" aria-live="polite">
        {rows.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3 last:border-0 last:pb-0">
            <dt className="text-sm text-white/80">{r.label}</dt>
            <dd className={`text-right font-semibold tabular-nums ${r.highlight ? "font-display text-xl text-gold-400" : "text-base"}`}>{r.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 space-y-1 text-[11px] leading-relaxed text-white/60">
        <p>*The calculated results are only reference values.</p>
        <p>*All values are calculated in real-time based on live market prices.</p>
      </div>
    </div>
  );
}

function Layout({ fields, results }: { fields: ReactNode; results: ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div className="grid content-start gap-4 sm:grid-cols-2">{fields}</div>
      {results}
    </div>
  );
}

// Asset class + symbol pair used by most tools; keeps the symbol valid when the class or the feed changes.
function useInstrument(data: CalcData, initial = "EURUSD") {
  const [asset, setAsset] = useState<AssetClass>("forex");
  const [picked, setPicked] = useState(initial);
  const list = data.symbols(asset);
  const symbol = list.includes(picked) ? picked : (list[0] ?? picked);
  const quote = data.byName.get(symbol);
  const fields = (
    <>
      <Select label="Asset Class" value={asset} options={[{ value: "forex", label: "Forex" }, { value: "metals", label: "Metals" }]} onChange={(v) => setAsset(v as AssetClass)} />
      <Select label="Symbol" value={symbol} options={toOptions(list.length ? list : [symbol])} onChange={setPicked} />
    </>
  );
  return { symbol, live: quote, fields, ...spec(symbol) };
}

function pipValueIn(data: CalcData, symbol: string, lots: number, currency: string) {
  const s = spec(symbol);
  return data.convert(lots * s.contract * s.pipSize, s.quote, currency);
}

function exampleSwap(symbol: string) {
  return swapExamples.find((e) => e.instrument.replace("/", "") === symbol) ?? null;
}

function ForexTool({ data }: { data: CalcData }) {
  const inst = useInstrument(data);
  const [currency, setCurrency] = useState("USD");
  const [leverage, setLeverage] = useState(100);
  const [lots, setLots] = useState(1);
  const [nights, setNights] = useState(1);
  const margin = data.convert((lots * inst.contract) / leverage, inst.base, currency);
  const pipValue = pipValueIn(data, inst.symbol, lots, currency);
  const swap = exampleSwap(inst.symbol);
  const swapValue = (pips: number) => (swap && pipValue !== null ? fmt(pips * pipValue * nights, currency) : "See platform");

  return (
    <Layout
      fields={
        <>
          <Select label="Account Base Currency" value={currency} options={toOptions(ACCOUNT_CURRENCIES)} onChange={setCurrency} />
          {inst.fields}
          <Select label="Leverage for Margin" value={String(leverage)} options={toOptions(LEVERAGES).map((o) => ({ ...o, label: `1:${o.value}` }))} onChange={(v) => setLeverage(Number(v))} />
          <NumberInput label="Volume in Lots" value={lots} onChange={setLots} step="0.01" />
          <NumberInput label="Holding Period (nights)" value={nights} onChange={setNights} step="1" />
        </>
      }
      results={
        <Results
          rows={[
            { label: "Required Margin", value: fmt(margin, currency), highlight: true },
            { label: "Pip Value", value: fmt(pipValue, currency) },
            { label: "Swap Long", value: swap ? swapValue(swap.long) : "See platform" },
            { label: "Swap Short", value: swap ? swapValue(swap.short) : "See platform" },
          ]}
        />
      }
    />
  );
}

function SwapTool({ data }: { data: CalcData }) {
  const inst = useInstrument(data);
  const [currency, setCurrency] = useState("USD");
  const [position, setPosition] = useState<Position>("buy");
  const [lots, setLots] = useState(1);
  const [nights, setNights] = useState(1);
  const swap = exampleSwap(inst.symbol);
  const pips = swap ? (position === "buy" ? swap.long : swap.short) : null;
  const pipValue = pipValueIn(data, inst.symbol, lots, currency);
  const total = pips !== null && pipValue !== null ? pips * pipValue * nights : null;

  return (
    <Layout
      fields={
        <>
          {inst.fields}
          <Select label="Currency" value={currency} options={toOptions(ACCOUNT_CURRENCIES)} onChange={setCurrency} />
          <Select label="Trade Position" value={position} options={[{ value: "buy", label: "Buy (Long)" }, { value: "sell", label: "Sell (Short)" }]} onChange={(v) => setPosition(v as Position)} />
          <NumberInput label="Volume in Lots" value={lots} onChange={setLots} step="0.01" />
          <NumberInput label="Nights held" value={nights} onChange={setNights} step="1" />
        </>
      }
      results={
        <Results
          rows={[
            { label: "Swap rate", value: pips === null ? "See platform" : `${pips > 0 ? "+" : ""}${pips.toFixed(2)} pips` },
            { label: "Total swap", value: pips === null ? "Available for EUR/USD, USD/JPY, GBP/USD" : fmt(total, currency), highlight: pips !== null },
          ]}
        />
      }
    />
  );
}

function ProfitTool({ data }: { data: CalcData }) {
  const inst = useInstrument(data);
  const [currency, setCurrency] = useState("USD");
  const [position, setPosition] = useState<Position>("buy");
  const [lots, setLots] = useState(1);
  const live = inst.live ? Number(mid(inst.live).toFixed(inst.live.digits)) : 0;
  const [open, setOpen] = useState<number | null>(null);
  const [close, setClose] = useState<number | null>(null);
  const openPrice = open ?? live;
  const closePrice = close ?? live;
  const direction = position === "buy" ? 1 : -1;
  const priceMove = (closePrice - openPrice) * direction;
  const profit = data.convert(priceMove * lots * inst.contract, inst.quote, currency);

  return (
    <Layout
      fields={
        <>
          {inst.fields}
          <Select label="Base Currency" value={currency} options={toOptions(ACCOUNT_CURRENCIES)} onChange={setCurrency} />
          <Select label="Trade Position" value={position} options={[{ value: "buy", label: "Buy" }, { value: "sell", label: "Sell" }]} onChange={(v) => setPosition(v as Position)} />
          <NumberInput label="Open Price" value={openPrice} onChange={setOpen} />
          <NumberInput label="Close Price" value={closePrice} onChange={setClose} />
          <NumberInput label="Volume in Lots" value={lots} onChange={setLots} step="0.01" />
        </>
      }
      results={
        <Results
          rows={[
            { label: "Pips", value: fmt(priceMove / inst.pipSize, undefined, 1) },
            { label: "Profit / Loss", value: fmt(profit, currency), highlight: true },
          ]}
        />
      }
    />
  );
}

function MarginTool({ data }: { data: CalcData }) {
  const inst = useInstrument(data);
  const [leverage, setLeverage] = useState(100);
  const [currency, setCurrency] = useState("USD");
  const [lots, setLots] = useState(1);
  const notional = data.convert(lots * inst.contract, inst.base, currency);

  return (
    <Layout
      fields={
        <>
          {inst.fields}
          <Select label="Leverage" value={String(leverage)} options={toOptions(LEVERAGES).map((o) => ({ ...o, label: `1:${o.value}` }))} onChange={(v) => setLeverage(Number(v))} />
          <Select label="Currency" value={currency} options={toOptions(ACCOUNT_CURRENCIES)} onChange={setCurrency} />
          <NumberInput label="Volume in Lots" value={lots} onChange={setLots} step="0.01" />
        </>
      }
      results={
        <Results
          rows={[
            { label: "Position value", value: fmt(notional, currency) },
            { label: "Required Margin", value: fmt(notional === null ? null : notional / leverage, currency), highlight: true },
          ]}
        />
      }
    />
  );
}

function PipTool({ data }: { data: CalcData }) {
  const inst = useInstrument(data);
  const [currency, setCurrency] = useState("USD");
  const [lots, setLots] = useState(1);

  return (
    <Layout
      fields={
        <>
          {inst.fields}
          <Select label="Currency" value={currency} options={toOptions(ACCOUNT_CURRENCIES)} onChange={setCurrency} />
          <NumberInput label="Volume in Lots" value={lots} onChange={setLots} step="0.01" />
        </>
      }
      results={
        <Results
          rows={[
            { label: "Pip size", value: String(inst.pipSize) },
            { label: "Pip Value", value: fmt(pipValueIn(data, inst.symbol, lots, currency), currency), highlight: true },
          ]}
        />
      }
    />
  );
}

function ConverterTool({ data }: { data: CalcData }) {
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [amount, setAmount] = useState(1000);
  const result = data.convert(amount, from, to);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
          <Select label="From Currency" value={from} options={toOptions(ACCOUNT_CURRENCIES)} onChange={setFrom} />
          <button
            type="button"
            aria-label="Swap currencies"
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
            className="mx-auto grid size-11 place-items-center rounded-full bg-gold-400 text-brand-950 transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-brand-700"
          >
            <Glyph name="swap" className="size-5" />
          </button>
          <Select label="To Currency" value={to} options={toOptions(ACCOUNT_CURRENCIES)} onChange={setTo} />
        </div>
        <NumberInput label="Amount" value={amount} onChange={setAmount} />
        <Results rows={[{ label: `${fmt(amount, from)} =`, value: fmt(result, to, 4), highlight: true }]} />
      </div>

      <div className="space-y-6">
        <div className={`overflow-hidden ${lightCard}`}>
          <p className="border-b border-line px-5 py-4 font-display font-bold text-ink">Live Currency Exchange Rates</p>
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-muted text-xs tracking-wider text-muted uppercase">
              <tr>
                <th scope="col" className="px-5 py-2.5 font-semibold">Symbol</th>
                <th scope="col" className="px-5 py-2.5 font-semibold">Buy</th>
                <th scope="col" className="px-5 py-2.5 font-semibold">Sell</th>
              </tr>
            </thead>
            <tbody>
              {RATE_SYMBOLS.map((s) => {
                const q = data.byName.get(s);
                return (
                  <tr key={s} className="border-t border-line">
                    <th scope="row" className="px-5 py-3 font-semibold text-ink">{s}</th>
                    <td className="px-5 py-3 tabular-nums">{q ? q.ask.toFixed(q.digits) : "—"}</td>
                    <td className="px-5 py-3 tabular-nums">{q ? q.bid.toFixed(q.digits) : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="border-t border-line px-5 py-3 text-[11px] font-semibold tracking-wide text-muted uppercase">
            {data.status === "connected" ? "Live (indicative)" : "Connecting to live prices…"}
          </p>
        </div>
        <div className="flex items-center gap-5 rounded-[1.75rem] bg-surface-muted p-5 ring-1 ring-brand-300/40">
          <svg aria-hidden viewBox="0 0 120 76" className="hidden h-auto w-32 shrink-0 sm:block">
            <rect width="120" height="76" rx="16" fill="var(--color-brand-800)" />
            {[
              [16, 44, 18, 34, 58],
              [30, 36, 14, 26, 52],
              [44, 40, 20, 30, 56],
              [58, 28, 14, 20, 46],
              [72, 32, 16, 24, 52],
              [86, 20, 18, 12, 44],
              [100, 16, 14, 10, 36],
            ].map(([x, y, h, top, bottom], i) => (
              <g key={x} stroke={i % 3 === 2 ? "var(--color-brand-400)" : "var(--color-gold-400)"} fill={i % 3 === 2 ? "var(--color-brand-400)" : "var(--color-gold-400)"}>
                <path d={`M${x} ${top}V${bottom}`} strokeWidth="1.5" />
                <rect x={x - 4} y={y} width="8" height={h} rx="1.5" stroke="none" />
              </g>
            ))}
          </svg>
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">
              <Tile glyph="globe" size="sm" />
              Currency Terms
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {CURRENCY_TERMS.map((term) => (
                <li key={term} className="rounded-full bg-white px-3 py-1 text-xs text-ink ring-1 ring-brand-300/40">
                  {term}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function FibonacciTool() {
  const [high, setHigh] = useState(1.12);
  const [low, setLow] = useState(1.08);
  const [trend, setTrend] = useState<"up" | "down">("up");
  const range = high - low;
  const valid = range > 0;

  return (
    <Layout
      fields={
        <>
          <NumberInput label="High" value={high} onChange={setHigh} />
          <NumberInput label="Low" value={low} onChange={setLow} />
          <Select label="Uptrend & Downtrend" value={trend} options={[{ value: "up", label: "Uptrend" }, { value: "down", label: "Downtrend" }]} onChange={(v) => setTrend(v as "up" | "down")} />
          {!valid && <p className="text-sm text-rose-600 sm:col-span-2">High must be above Low.</p>}
        </>
      }
      results={
        <Results
          rows={FIB_LEVELS.map((level, i) => ({
            label: `R${i + 1} · ${(level * 100).toFixed(level === 0.5 ? 0 : 2)}%`,
            value: valid ? (trend === "up" ? high - range * level : low + range * level).toFixed(5) : "—",
          }))}
        />
      }
    />
  );
}

function PositionSizeTool({ data }: { data: CalcData }) {
  const inst = useInstrument(data);
  const [currency, setCurrency] = useState("USD");
  const [balance, setBalance] = useState(10_000);
  const [riskPct, setRiskPct] = useState(2);
  const [stopPips, setStopPips] = useState(20);
  const riskAmount = (balance * riskPct) / 100;
  const pipPerLot = pipValueIn(data, inst.symbol, 1, currency);
  const lots = pipPerLot && stopPips > 0 ? riskAmount / (stopPips * pipPerLot) : null;

  return (
    <Layout
      fields={
        <>
          {inst.fields}
          <Select label="Currency" value={currency} options={toOptions(ACCOUNT_CURRENCIES)} onChange={setCurrency} />
          <NumberInput label="Account Balance" value={balance} onChange={setBalance} />
          <NumberInput label="Risk Percentage" value={riskPct} onChange={setRiskPct} step="0.1" />
          <NumberInput label="Stop Loss (pips)" value={stopPips} onChange={setStopPips} step="1" />
        </>
      }
      results={
        <Results
          rows={[
            { label: "Amount at risk", value: fmt(riskAmount, currency) },
            { label: "Position size", value: lots === null ? "—" : `${lots.toFixed(2)} lots`, highlight: true },
            { label: "Units", value: lots === null ? "—" : Math.round(lots * inst.contract).toLocaleString("en-US") },
          ]}
        />
      }
    />
  );
}

function RiskRewardTool() {
  const [entry, setEntry] = useState(1.1);
  const [stop, setStop] = useState(1.095);
  const [target, setTarget] = useState(1.115);
  const risk = Math.abs(entry - stop);
  const reward = Math.abs(target - entry);

  return (
    <Layout
      fields={
        <>
          <NumberInput label="Price A (entry)" value={entry} onChange={setEntry} />
          <NumberInput label="Price B (stop loss)" value={stop} onChange={setStop} />
          <NumberInput label="Price C (target)" value={target} onChange={setTarget} />
        </>
      }
      results={
        <Results
          rows={[
            { label: "Target", value: fmt(target, undefined, 5) },
            { label: "Risk", value: fmt(risk, undefined, 5) },
            { label: "Reward", value: fmt(reward, undefined, 5) },
            { label: "Ratio", value: risk > 0 ? `1 : ${(reward / risk).toFixed(2)}` : "—", highlight: true },
          ]}
        />
      }
    />
  );
}

function NotionalTool({ data }: { data: CalcData }) {
  const inst = useInstrument(data, "AUDUSD");
  const [lots, setLots] = useState(1);
  const toUsd = data.convert(1, inst.base, "USD");
  const notional = toUsd === null ? null : (lots * inst.contract * toUsd) / 1_000_000;

  return (
    <Layout
      fields={
        <>
          {inst.fields}
          <NumberInput label="Volume in Lots" value={lots} onChange={setLots} step="0.01" />
          <div className="grid grid-cols-2 gap-3 sm:col-span-2">
            <div className="rounded-xl bg-surface-muted p-4">
              <p className="text-xs text-muted">Contract Size</p>
              <p className="mt-1 font-mono text-lg font-semibold text-ink">{inst.contract.toLocaleString("en-US")}</p>
            </div>
            <div className="rounded-xl bg-surface-muted p-4">
              <p className="text-xs text-muted">Exchange Rate ({inst.base}/USD)</p>
              <p className="mt-1 font-mono text-lg font-semibold text-ink">{toUsd === null ? "—" : toUsd.toFixed(4)}</p>
            </div>
          </div>
        </>
      }
      results={<Results rows={[{ label: "Approx. Notional Volume (in millions of USD)", value: fmt(notional), highlight: true }]} />}
    />
  );
}

function ActiveTool({ id, data }: { id: CalculatorTabId; data: CalcData }) {
  switch (id) {
    case "swap":
      return <SwapTool data={data} />;
    case "profit":
      return <ProfitTool data={data} />;
    case "margin":
      return <MarginTool data={data} />;
    case "pip":
      return <PipTool data={data} />;
    case "converter":
      return <ConverterTool data={data} />;
    case "fibonacci":
      return <FibonacciTool />;
    case "position-size":
      return <PositionSizeTool data={data} />;
    case "risk-reward":
      return <RiskRewardTool />;
    case "notional":
      return <NotionalTool data={data} />;
    default:
      return <ForexTool data={data} />;
  }
}

export function TradingCalculator() {
  const active = useSyncExternalStore(subscribeCalculatorTab, readCalculatorTab, () => "forex" as CalculatorTabId);
  const data = useCalculatorData();
  const tablistRef = useRef<HTMLDivElement>(null);

  // On narrow screens the strip scrolls sideways; keep the selected tool visible (set scrollLeft so the page itself never jumps).
  useEffect(() => {
    const list = tablistRef.current;
    const tab = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!list || !tab) return;
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div className="overflow-hidden rounded-[28px] border border-line bg-white">
      <div ref={tablistRef} role="tablist" aria-label="Calculator" className="relative flex gap-1 overflow-x-auto border-b border-line bg-surface-muted p-2">
        {calculatorTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={tab.id === active}
            onClick={() => selectCalculatorTab(tab.id)}
            className={`min-h-10 shrink-0 rounded-xl px-4 text-sm font-semibold whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
              tab.id === active ? "bg-brand-700 text-white" : "text-muted hover:bg-white hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" key={active} className="animate-pass-in p-5 sm:p-8">
        <ActiveTool id={active} data={data} />
      </div>
    </div>
  );
}
