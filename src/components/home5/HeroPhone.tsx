"use client";

import { useMarketData } from "@/components/market/MarketDataProvider";

const STILL = "motion-reduce:[animation:none]";

const PRICES = [
  { symbol: "EURAUD", name: "Euro vs Aus Dollar" },
  { symbol: "EURCAD", name: "Euro vs Can Dollar" },
  { symbol: "EURCHF", name: "Euro vs Swiss Franc" },
  { symbol: "EURGBP", name: "Euro vs Pound" },
  { symbol: "EURHKD", name: "Euro vs HK Dollar" },
  { symbol: "GBPUSD", name: "Pound vs US Dollar" },
];

const NAV = ["Prices", "Charts", "Trade", "History"];

// Terminal-style quote: the last two digits (the pips) are drawn large.
function Price({ value, digits, tick }: { value?: number; digits?: number; tick?: number }) {
  if (value === undefined || digits === undefined) {
    return <span className="mt-1 block h-7 w-24 animate-pulse rounded bg-white/30" />;
  }
  const text = value.toFixed(digits);
  return (
    <p key={tick} className={`font-bold tabular-nums leading-none [animation:price-pop_.35s_ease-out] ${STILL}`}>
      <span className="text-base">{text.slice(0, -2)}</span>
      <span className="text-[1.9rem]">{text.slice(-2)}</span>
    </p>
  );
}

export function HeroPhone() {
  const { quotes } = useMarketData();
  const gold = quotes.find((q) => q.name === "XAUUSD");

  return (
    <div className="relative mx-auto h-[25rem] w-full sm:h-[42rem]">
      <div className="absolute top-0 left-1/2 h-[42rem] w-[36rem] -translate-x-1/2 origin-top max-sm:scale-[0.58]">
        <div aria-hidden className="absolute top-1/2 left-1/2 size-[34rem] -translate-1/2 rounded-full bg-[radial-gradient(circle,rgb(133_71_194/0.55),rgb(253_206_42/0.1)_45%,transparent_70%)] blur-2xl" />
        <div aria-hidden className="absolute top-1/2 left-1/2 size-[30rem] -translate-1/2 rounded-full border border-dashed border-white/20" />

        {/* Phone */}
        <div className="absolute top-8 left-1/2 w-[20rem] -translate-x-1/2 -rotate-7">
          <div className="rounded-[3rem] border-[10px] border-[#2a1260] bg-white p-5 pb-3 shadow-[0_50px_80px_-20px_rgb(10_2_25/0.8)]">
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-[#1c0b3a]">$0.00</span>
              <span className="rounded-full bg-[#ebe3fa] px-3 py-1 text-xs font-semibold text-[#3b1d78]">2000047 · LIVE</span>
            </div>
            <p className="mt-4 text-2xl font-bold text-[#1c0b3a]">Prices</p>

            <ul className="mt-3 space-y-2.5">
              {PRICES.map((row) => {
                const quote = quotes.find((q) => q.name === row.symbol);
                const flash = quote?.direction === "up" ? "animate-flash-up" : quote?.direction === "down" ? "animate-flash-down" : "";
                return (
                <li key={row.symbol} className="flex items-center justify-between gap-2 rounded-2xl border border-[#e6ddf6] bg-[#f6f2fd] px-3.5 py-2.5">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#1c0b3a]">{row.symbol}</p>
                    <p className="truncate text-[0.7rem] text-[#6b5c88]">{row.name}</p>
                  </div>
                  {quote ? (
                    <div key={quote.tick} className="flex shrink-0 gap-1.5 text-xs font-semibold tabular-nums">
                      <span className={`rounded-md bg-rose-100 px-2 py-1 text-rose-600 ${flash}`}>{quote.bid.toFixed(quote.digits)}</span>
                      <span className={`rounded-md bg-emerald-100 px-2 py-1 text-emerald-600 ${flash}`}>{quote.ask.toFixed(quote.digits)}</span>
                    </div>
                  ) : (
                    <div className="flex shrink-0 gap-1.5">
                      <span className="h-6 w-14 animate-pulse rounded-md bg-rose-100" />
                      <span className="h-6 w-14 animate-pulse rounded-md bg-emerald-100" />
                    </div>
                  )}
                </li>
                );
              })}
            </ul>

            <nav aria-hidden className="mt-4 flex justify-between border-t border-[#eee8f8] px-1 pt-3 text-xs font-medium text-[#8a7fa3]">
              {NAV.map((item, i) => (
                <span key={item} className={i === 0 ? "font-semibold text-brand-600" : ""}>{item}</span>
              ))}
            </nav>
          </div>
        </div>

        {/* Live execution */}
        <div className="absolute top-14 right-0 flex items-center gap-2.5 rounded-full border border-white/15 bg-[#2a1260] px-4 py-2.5 text-sm font-semibold text-white shadow-xl">
          <span className="relative flex size-2.5">
            <span className={`absolute inset-0 rounded-full bg-emerald-400 animate-ping-slow ${STILL}`} />
            <span className="relative size-2.5 rounded-full bg-emerald-400" />
          </span>
          Live execution · 22% faster
        </div>

        {/* XAUUSD quote */}
        <div className="absolute top-36 left-0 w-[18rem] rounded-3xl border border-[#e6ddf6] bg-white p-4 shadow-[0_30px_50px_-20px_rgb(10_2_25/0.7)]">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#ffe27a] to-[#e0a800] text-xs font-extrabold text-brand-950 shadow-inner ring-2 ring-amber-200">Au</span>
            <div className="min-w-0 flex-1">
              <p className="font-bold leading-tight text-[#1c0b3a]">XAUUSD</p>
              <p className="text-xs text-[#6b5c88]">Gold vs US Dollar</p>
            </div>
            <span
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-bold ${
                gold?.direction === "down" ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"
              }`}
            >
              <span aria-hidden>{gold?.direction === "down" ? "▼" : "▲"}</span>
              LIVE
            </span>
          </div>

          <div className="relative mt-4 grid grid-cols-2 gap-1.5">
            <div className="rounded-l-2xl rounded-r-md bg-gradient-to-b from-rose-500 to-rose-600 px-3 pt-2 pb-2.5 text-white shadow-[0_10px_20px_-10px_rgb(225_29_72/0.8)]">
              <p className="text-[0.65rem] font-bold tracking-widest text-white/80">SELL</p>
              <Price value={gold?.bid} digits={gold?.digits} tick={gold?.tick} />
            </div>
            <div className="rounded-l-md rounded-r-2xl bg-gradient-to-b from-emerald-500 to-emerald-600 px-3 pt-2 pb-2.5 text-right text-white shadow-[0_10px_20px_-10px_rgb(5_150_105/0.8)]">
              <p className="text-[0.65rem] font-bold tracking-widest text-white/80">BUY</p>
              <Price value={gold?.ask} digits={gold?.digits} tick={gold?.tick} />
            </div>
            <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#e6ddf6] bg-white px-2 py-0.5 text-[0.65rem] font-bold tabular-nums text-[#3b1d78] shadow">
              {gold ? gold.spread : "–"}
            </span>
          </div>
        </div>

        {/* Copy trading */}
        <div className="absolute top-[23rem] right-0 w-[16rem] rounded-3xl border border-[#e6ddf6] bg-white p-5 shadow-[0_30px_50px_-20px_rgb(10_2_25/0.7)]">
          <p className="text-xs text-[#6b5c88]">Copy Trading · This week</p>
          <p className="mt-1 text-3xl font-bold text-emerald-600">+$1,284.60</p>
          <svg viewBox="0 0 200 40" className="mt-3 h-10 w-full" aria-hidden>
            <path
              d="M0 34 L22 30 L42 32 L64 22 L86 26 L108 16 L130 19 L152 9 L174 13 L200 3"
              pathLength={1}
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1"
              className={`text-emerald-500 animate-draw-loop ${STILL}`}
            />
          </svg>
        </div>

        {/* Fast withdrawals */}
        <div className="absolute bottom-6 left-4 flex items-center gap-3.5 rounded-2xl border border-white/15 bg-[#2a1260] p-3.5 pr-6 shadow-xl">
          <span className={`grid size-11 place-items-center rounded-xl bg-gold-400 text-brand-950 animate-icon-nudge ${STILL}`}>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
              <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
            </svg>
          </span>
          <div>
            <p className="font-semibold text-white">Fast withdrawals</p>
            <p className="text-xs text-white/65">Deposit &amp; withdraw in minutes</p>
          </div>
        </div>
      </div>
    </div>
  );
}
