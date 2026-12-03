"use client";

import { useMarketData } from "@/components/market/MarketDataProvider";
import { toolInstruments, type ToolInstrument } from "@/content/analysis-tools";

// USD value of one unit of each currency, read from the pair that quotes it against USD.
const USD_LEGS: Record<string, { symbol: string; invert: boolean }> = {
  EUR: { symbol: "EURUSD", invert: false },
  GBP: { symbol: "GBPUSD", invert: false },
  AUD: { symbol: "AUDUSD", invert: false },
  NZD: { symbol: "NZDUSD", invert: false },
  JPY: { symbol: "USDJPY", invert: true },
  CAD: { symbol: "USDCAD", invert: true },
  CHF: { symbol: "USDCHF", invert: true },
  XAU: { symbol: "XAUUSD", invert: false },
  XAG: { symbol: "XAGUSD", invert: false },
};

const bySymbol = new Map(toolInstruments.map((i) => [i.symbol, i]));

/** Live mid prices when the feed is connected, otherwise the indicative reference prices from the content file. */
export function useToolPricing() {
  const { quotes, status } = useMarketData();
  const live = new Map(quotes.map((q) => [q.name, (q.bid + q.ask) / 2]));

  const price = (symbol: string) => live.get(symbol) ?? bySymbol.get(symbol)?.reference ?? NaN;

  const usdPer = (ccy: string) => {
    if (ccy === "USD") return 1;
    const leg = USD_LEGS[ccy];
    if (!leg) return NaN;
    const p = price(leg.symbol);
    return leg.invert ? 1 / p : p;
  };

  const convert = (amount: number, from: string, to: string) => (from === to ? amount : (amount * usdPer(from)) / usdPer(to));

  return { price, convert, isLive: status === "connected" && live.size > 0 };
}

export function findInstrument(symbol: string): ToolInstrument {
  return bySymbol.get(symbol) ?? toolInstruments[0];
}
