"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { InstrumentCategory } from "@/content/trading-instruments";

const PAGE_SIZES = [5, 10, 15];

const columns = [
  { key: "size", label: "Contract Size" },
  { key: "spread", label: "Spread (pips)" },
  { key: "commission", label: "Commission" },
  { key: "min", label: "Min volume per click" },
  { key: "max", label: "Max volume per click" },
  { key: "leverage", label: "Leverage" },
  { key: "hours", label: "Trading hours (GMT+2)" },
] as const;

export function InstrumentsExplorer({ categories, disclaimer }: { categories: InstrumentCategory[]; disclaimer: string }) {
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState("");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(0);
  const panelId = useId();

  const category = categories[active];
  const needle = query.trim().toLowerCase();
  const filtered = needle ? category.instruments.filter((item) => item.symbol.toLowerCase().includes(needle)) : category.instruments;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount - 1);
  const start = currentPage * pageSize;
  const visible = filtered.slice(start, start + pageSize);
  const rangeLabel = filtered.length === 0 ? "0 of 0" : `${start + 1}–${start + visible.length} of ${filtered.length}`;

  const selectCategory = (index: number) => {
    setActive(index);
    setQuery("");
    setPage(0);
  };

  return (
    <div>
      {/* Market rail: the active market stretches open (orbit ring + count), the rest stay compact. */}
      <div
        role="tablist"
        aria-label="Instrument categories"
        className="grid grid-cols-3 gap-1.5 rounded-[1.75rem] border border-line bg-white p-1.5 shadow-sm lg:flex"
      >
        {categories.map((c, i) => {
          const selected = i === active;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`${panelId}-tab-${i}`}
              aria-selected={selected}
              aria-controls={panelId}
              onClick={() => selectCategory(i)}
              className={`group relative flex min-h-20 min-w-0 flex-col items-center justify-center gap-2 overflow-hidden rounded-[1.4rem] px-3 py-3 text-center transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 lg:flex-row lg:justify-start lg:gap-3 lg:text-left ${
                selected ? "bg-brand-700 text-white shadow-lg shadow-brand-700/25 lg:flex-[2.1]" : "text-ink hover:bg-brand-700/[0.05] lg:flex-1"
              }`}
            >
              <span className="relative grid size-11 shrink-0 place-items-center">
                {selected && (
                  <span
                    aria-hidden
                    className="absolute -inset-1.5 rounded-full border border-dashed border-gold-400/80 animate-[spin_9s_linear_infinite] motion-reduce:animate-none"
                  />
                )}
                <span
                  className={`grid size-11 place-items-center rounded-full transition duration-300 ${
                    selected ? "bg-white" : "bg-brand-700/[0.06] group-hover:-rotate-12 group-hover:scale-110"
                  }`}
                >
                  <Image src={c.icon} alt="" width={26} height={26} className="size-6.5 object-contain" />
                </span>
              </span>

              <span className="min-w-0">
                <span className="block truncate font-display text-sm font-bold sm:text-base">{c.label}</span>
                <span className={`block text-xs tabular-nums ${selected ? "text-white/75" : "text-muted"}`}>
                  {c.instruments.length}
                  <span className={selected ? "" : "lg:hidden"}> instruments</span>
                </span>
              </span>

              {selected && (
                <span
                  aria-hidden
                  className="absolute right-4 hidden font-display text-5xl leading-none font-bold text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.35)] animate-pass-in lg:block motion-reduce:animate-none"
                >
                  {String(c.instruments.length).padStart(2, "0")}
                  <span className="text-gold-400 [-webkit-text-stroke:0]">.</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${panelId}-tab-${active}`}
        className="mt-6 overflow-hidden rounded-[28px] border border-line bg-white shadow-sm"
      >
        <div className="flex flex-col gap-4 border-b border-line p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-ink">
              {category.label}
              <span className="text-gold-400">.</span>
            </h3>
            <p className="mt-1 text-sm text-muted">{disclaimer}</p>
          </div>
          <label className="relative block sm:w-72">
            <span className="sr-only">Search {category.label} symbols</span>
            <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(0);
              }}
              placeholder="Search"
              className="h-11 w-full rounded-xl border border-line bg-surface-muted pr-4 pl-10 text-sm text-ink placeholder:text-muted focus:border-brand-500 focus:bg-white focus:outline-none"
            />
          </label>
        </div>

        {/* Desktop / tablet: full table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[56rem] border-collapse text-sm">
            <caption className="sr-only">{category.label} trading conditions</caption>
            <thead>
              <tr className="bg-surface-muted">
                <th scope="col" className="px-5 py-3.5 text-left text-xs font-semibold tracking-wide text-muted uppercase">
                  Symbol
                </th>
                {columns.map((col) => (
                  <th key={col.key} scope="col" className="px-4 py-3.5 text-left text-xs font-semibold tracking-wide text-muted uppercase">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody key={`${category.id}-${currentPage}-${needle}`} className="animate-pass-in motion-reduce:animate-none">
              {visible.map((item) => (
                <tr key={item.symbol} className="border-t border-line transition-colors hover:bg-brand-700/[0.04]">
                  <th scope="row" className="px-5 py-4 text-left font-display font-bold text-ink">
                    <span className="inline-flex items-center gap-2">
                      <span aria-hidden className="size-1.5 rounded-full bg-gold-400" />
                      {item.symbol}
                    </span>
                  </th>
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-4 py-4 tabular-nums ${col.key === "leverage" ? "font-semibold text-brand-700" : "text-ink/80"} ${col.key === "hours" ? "min-w-48 text-xs leading-relaxed" : "whitespace-nowrap"}`}
                    >
                      {item[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Phone: one card per symbol */}
        <ul key={`${category.id}-${currentPage}-${needle}-m`} className="grid animate-pass-in gap-3 p-4 md:hidden motion-reduce:animate-none">
          {visible.map((item) => (
            <li key={item.symbol} className="rounded-2xl border border-line p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-lg font-bold text-ink">{item.symbol}</span>
                <span className="rounded-full bg-brand-700/[0.07] px-2.5 py-1 text-xs font-semibold text-brand-700">{item.leverage}</span>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {columns
                  .filter((col) => col.key !== "leverage")
                  .map((col) => (
                    <div key={col.key} className={col.key === "hours" ? "col-span-2" : undefined}>
                      <dt className="text-xs text-muted">{col.label}</dt>
                      <dd className="font-medium text-ink tabular-nums">{item[col.key]}</dd>
                    </div>
                  ))}
              </dl>
            </li>
          ))}
        </ul>

        {visible.length === 0 && (
          <p className="px-6 py-12 text-center text-sm text-muted">
            No {category.label.toLowerCase()} symbol matches “{query.trim()}”.
          </p>
        )}

        <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-3 border-t border-line px-5 py-4 text-sm text-muted sm:px-6">
          <label className="flex items-center gap-2">
            Rows per page:
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(0);
              }}
              className="h-9 rounded-lg border border-line bg-white px-2 text-ink focus:border-brand-500 focus:outline-none"
            >
              {PAGE_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
          <span className="tabular-nums" aria-live="polite">
            {rangeLabel}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage === 0}
              onClick={() => setPage(currentPage - 1)}
              className="grid size-10 place-items-center rounded-xl border border-line text-ink transition hover:border-brand-500/50 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-4">
                <path d="m15 6-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage >= pageCount - 1}
              onClick={() => setPage(currentPage + 1)}
              className="grid size-10 place-items-center rounded-xl border border-line text-ink transition hover:border-brand-500/50 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-4">
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
