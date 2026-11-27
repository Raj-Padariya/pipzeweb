"use client";

import { useMemo, useState } from "react";

const TIMEFRAMES = [
  { id: "1m", bars: 1 },
  { id: "15m", bars: 2 },
  { id: "1H", bars: 3 },
  { id: "4H", bars: 4 },
  { id: "1D", bars: 6 },
  { id: "1M", bars: 8 },
] as const;

type TimeframeId = (typeof TIMEFRAMES)[number]["id"];
type Candle = { open: number; close: number; high: number; low: number };

const CANDLES = 28;
const WIDTH = 320;
const HEIGHT = 150;

// Deterministic walk so server and client render the same illustration.
function seededSeries(length: number) {
  let seed = 7;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const prices: number[] = [];
  let price = 100;
  for (let i = 0; i < length; i++) {
    price += (next() - 0.47) * 2.2;
    prices.push(price);
  }
  return prices;
}

const BASE = seededSeries(CANDLES * 8 + 1);

function buildCandles(barsPerCandle: number): Candle[] {
  const start = BASE.length - 1 - CANDLES * barsPerCandle;
  return Array.from({ length: CANDLES }, (_, i) => {
    const slice = BASE.slice(start + i * barsPerCandle, start + (i + 1) * barsPerCandle + 1);
    return { open: slice[0], close: slice[slice.length - 1], high: Math.max(...slice) + 0.3, low: Math.min(...slice) - 0.3 };
  });
}

function movingAverage(candles: Candle[], period: number) {
  return candles.map((_, i) => {
    const from = Math.max(0, i - period + 1);
    const window = candles.slice(from, i + 1);
    return window.reduce((sum, c) => sum + c.close, 0) / window.length;
  });
}

export function ChartToolsPanel() {
  const [timeframe, setTimeframe] = useState<TimeframeId>("1H");
  const [showMa, setShowMa] = useState(true);
  const [drawing, setDrawing] = useState(false);

  const bars = TIMEFRAMES.find((t) => t.id === timeframe)?.bars ?? 3;
  const candles = useMemo(() => buildCandles(bars), [bars]);
  const ma = useMemo(() => movingAverage(candles, 7), [candles]);

  const max = Math.max(...candles.map((c) => c.high));
  const min = Math.min(...candles.map((c) => c.low));
  const y = (v: number) => 8 + ((max - v) / (max - min)) * (HEIGHT - 16);
  const step = WIDTH / CANDLES;
  const maPath = ma.map((v, i) => `${i === 0 ? "M" : "L"}${(i * step + step / 2).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const last = candles[candles.length - 1];
  const lowest = candles.reduce((a, c) => (c.low < a.low ? c : a));
  const highest = candles.reduce((a, c) => (c.high > a.high ? c : a));

  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div aria-hidden className="absolute inset-x-[-6%] top-[10%] bottom-[-4%] -z-10 rounded-[48px] bg-[linear-gradient(160deg,rgb(95_37_158/0.14),rgb(253_206_42/0.16))]" />
      <div className="rounded-[28px] border border-line bg-white p-5 shadow-xl shadow-brand-700/8 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-base font-bold text-ink">EUR/USD · {timeframe}</p>
            <p className="text-xs text-muted">TradingView chart · illustration</p>
          </div>
          <span className={`rounded-full px-2.5 py-1 font-mono text-xs font-bold ${last.close >= last.open ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}>
            {last.close >= last.open ? "▲" : "▼"} {Math.abs(((last.close - last.open) / last.open) * 100).toFixed(2)}%
          </span>
        </div>

        <div role="radiogroup" aria-label="Time interval" className="mt-4 flex flex-wrap gap-1.5">
          {TIMEFRAMES.map((t) => (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={t.id === timeframe}
              onClick={() => setTimeframe(t.id)}
              className={`min-h-9 min-w-11 rounded-lg px-2.5 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                t.id === timeframe ? "bg-brand-700 text-white" : "bg-surface-muted text-ink hover:bg-brand-700/10"
              }`}
            >
              {t.id}
            </button>
          ))}
        </div>

        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="mt-4 h-auto w-full rounded-xl bg-surface-muted/60" role="img" aria-label={`Illustrative ${timeframe} candlestick chart`}>
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1={0} x2={WIDTH} y1={HEIGHT * f} y2={HEIGHT * f} className="stroke-line" strokeWidth={0.6} />
          ))}
          {candles.map((c, i) => {
            const up = c.close >= c.open;
            const x = i * step + step / 2;
            return (
              <g key={i} className={up ? "fill-emerald-500 stroke-emerald-500" : "fill-rose-500 stroke-rose-500"}>
                <line x1={x} x2={x} y1={y(c.high)} y2={y(c.low)} strokeWidth={1} />
                <rect x={x - step * 0.3} width={step * 0.6} y={y(Math.max(c.open, c.close))} height={Math.max(1, Math.abs(y(c.open) - y(c.close)))} rx={0.8} />
              </g>
            );
          })}
          {showMa && <path d={maPath} fill="none" className="stroke-brand-700" strokeWidth={1.6} strokeLinejoin="round" />}
          {drawing && (
            <line
              x1={candles.indexOf(lowest) * step + step / 2}
              y1={y(lowest.low)}
              x2={candles.indexOf(highest) * step + step / 2}
              y2={y(highest.high)}
              className="stroke-gold-500"
              strokeWidth={1.6}
              strokeDasharray="4 3"
            />
          )}
        </svg>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={showMa}
            onClick={() => setShowMa((v) => !v)}
            className={`inline-flex min-h-9 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-brand-700 ${
              showMa ? "border-brand-700 bg-brand-700/6 text-brand-700" : "border-line text-ink hover:border-brand-700/30"
            }`}
          >
            <span aria-hidden className="h-0.5 w-4 rounded bg-brand-700" />
            Moving Average (7)
          </button>
          <button
            type="button"
            aria-pressed={drawing}
            onClick={() => setDrawing((v) => !v)}
            className={`inline-flex min-h-9 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-brand-700 ${
              drawing ? "border-gold-500 bg-gold-400/15 text-ink" : "border-line text-ink hover:border-brand-700/30"
            }`}
          >
            <span aria-hidden className="h-0.5 w-4 rounded border-t-2 border-dashed border-gold-500" />
            Trend line
          </button>
        </div>

        <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4 text-center">
          {[
            ["80+", "Indicators"],
            ["14", "Time intervals"],
            ["50+", "Drawing tools"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd className="font-display text-xl font-bold text-brand-700">{value}</dd>
              <dd className="text-[11px] text-muted">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
