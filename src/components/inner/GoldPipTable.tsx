"use client";

import { useState } from "react";
import { goldLotSizes } from "@/content/gold-trading";

const PIP_SIZE = 0.01;

// The live lot-size table, with a slider that turns a pip move into a price move and a dollar result for the chosen lot.
export function GoldPipTable() {
  const [selected, setSelected] = useState(0);
  const [pips, setPips] = useState(300);
  const lot = goldLotSizes[selected];
  const priceMove = pips * PIP_SIZE;
  const profit = priceMove * lot.ounces;

  return (
    <div className="card overflow-hidden rounded-[1.75rem]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <thead className="bg-surface-muted text-xs tracking-wide text-muted uppercase">
            <tr>
              <th className="px-5 py-4 font-semibold">Lot Size</th>
              <th className="px-5 py-4 font-semibold">Position (oz)</th>
              <th className="px-5 py-4 font-semibold">Pip Value</th>
              <th className="px-5 py-4 font-semibold">Dollar Move Per $1</th>
            </tr>
          </thead>
          <tbody>
            {goldLotSizes.map((row, i) => (
              <tr
                key={row.lot}
                onClick={() => setSelected(i)}
                aria-selected={i === selected}
                className={`cursor-pointer border-t border-line transition-colors ${i === selected ? "bg-gold-400/10" : "hover:bg-surface-muted"}`}
              >
                <td className="px-5 py-4 font-semibold text-ink">
                  <span className={`mr-2 inline-block size-2 rounded-full ${i === selected ? "bg-gold-400" : "bg-line"}`} />
                  {row.lot}
                </td>
                <td className="px-5 py-4 text-muted">{row.ounces} oz</td>
                <td className="px-5 py-4 text-muted">{row.pipValue}</td>
                <td className="px-5 py-4 text-muted">{row.perDollar}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-line bg-brand-950 p-6 text-white sm:p-8">
        <label htmlFor="gold-pips" className="flex items-center justify-between text-sm font-medium text-white/80">
          Try it: gold moves
          <span className="font-mono text-base font-bold text-gold-400 tabular-nums">{pips} pips</span>
        </label>
        <input
          id="gold-pips"
          type="range"
          min={10}
          max={1000}
          step={10}
          value={pips}
          onChange={(e) => setPips(Number(e.target.value))}
          className="mt-3 w-full accent-gold-400"
        />
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <p className="rounded-2xl bg-white/5 p-4">
            <span className="block text-xs text-white/60">Price move</span>
            <span className="mt-1 block font-mono text-2xl font-bold tabular-nums">${priceMove.toFixed(2)}</span>
          </p>
          <p className="rounded-2xl bg-white/5 p-4">
            <span className="block text-xs text-white/60">Result on {lot.lot}</span>
            <span className="mt-1 block font-mono text-2xl font-bold text-gold-400 tabular-nums">
              ${profit.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
