"use client";

import { useId, useState } from "react";
import { Glyph } from "@/components/art/Art";
import { Tile, lightCard } from "@/components/inner/FundingFeesArt";
import { StrokeIcon } from "@/components/company/CompanyArt";
import { faqCategories, helpKeywords, helpTopics } from "@/content/company-help";

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const answers = faqCategories.flatMap((c) =>
  c.items.map((item) => ({
    category: c,
    item,
    haystack: norm([item.q, item.a, ...(item.list ?? []), ...(item.groups?.flatMap((g) => [g.title, ...g.list]) ?? []), item.after ?? ""].join(" ")),
  })),
);

// Every word of the query must appear somewhere in the text.
const matches = (haystack: string, words: string[]) => words.every((w) => haystack.includes(w));

export function HelpSearch() {
  const [query, setQuery] = useState("");
  const inputId = useId();
  const words = norm(query).split(" ").filter(Boolean);
  const searching = words.length > 0;

  const topics = searching
    ? helpTopics.filter((t) => {
        const own = matches(norm(`${t.title} ${t.text}`), words);
        const category = faqCategories.find((c) => `/faq#${c.id}` === t.href);
        return own || (category && answers.some((a) => a.category === category && matches(a.haystack, words)));
      })
    : helpTopics;
  const found = searching ? answers.filter((a) => matches(a.haystack, words)) : [];

  return (
    <div>
      <div className={`mx-auto max-w-3xl p-3 ${lightCard}`}>
        <label htmlFor={inputId} className="sr-only">
          Search help topics
        </label>
        <div className="flex items-center gap-3 rounded-[1.25rem] bg-surface-muted px-4 focus-within:ring-2 focus-within:ring-brand-300/70">
          <StrokeIcon name="search" className="size-5 shrink-0 text-brand-700" />
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search deposits, verification, platforms…"
            className="h-14 w-full bg-transparent text-base text-ink placeholder:text-muted/70 focus:outline-none"
          />
          {searching && (
            <button type="button" onClick={() => setQuery("")} className="shrink-0 rounded-full px-3 py-1 text-xs font-semibold text-brand-700 hover:bg-white">
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="mx-auto mt-5 flex max-w-3xl flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-semibold tracking-wide text-muted uppercase">Top Search Keywords</span>
        {helpKeywords.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setQuery(k)}
            aria-pressed={norm(query) === norm(k)}
            className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-900 ring-1 ring-brand-300/50 transition hover:-translate-y-0.5 hover:ring-gold-400 aria-pressed:bg-gold-400 aria-pressed:ring-gold-400"
          >
            #{k}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="mt-10 text-sm font-semibold text-muted">
        {searching ? `${topics.length} topic${topics.length === 1 ? "" : "s"} and ${found.length} answer${found.length === 1 ? "" : "s"} for “${query.trim()}”` : "Browse by topic"}
      </p>

      {topics.length > 0 && (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => (
            <li key={t.title}>
              <a
                href={t.href}
                target={t.href.startsWith("http") ? "_blank" : undefined}
                rel={t.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`group flex h-full items-start gap-4 p-5 transition hover:-translate-y-1 ${lightCard}`}
              >
                <Tile glyph={t.glyph} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2 font-display text-base font-bold text-ink">
                    {t.title}
                    <StrokeIcon name="arrow" className="size-4 shrink-0 text-brand-400 transition group-hover:text-brand-700" />
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-muted">{t.text}</span>
                  {t.count ? <span className="mt-3 inline-block rounded-full bg-surface-muted px-2.5 py-1 text-xs font-semibold text-brand-700">{t.count} answers</span> : null}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}

      {found.length > 0 && (
        <div className="mt-10">
          <h3 className="font-display text-lg font-bold text-ink">Matching answers</h3>
          <div className="mt-4 grid gap-3">
            {found.map(({ category, item }) => (
              <details key={`${category.id}-${item.q}`} className="group rounded-2xl border border-line bg-white transition open:shadow-[0_18px_40px_-30px_rgb(95_37_158/0.6)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="block text-xs font-semibold text-brand-700">{category.title}</span>
                    <span className="font-display text-base font-semibold text-ink">{item.q}</span>
                  </span>
                  <Glyph name="arrowDown" className="size-4 shrink-0 text-brand-700 transition group-open:rotate-180" />
                </summary>
                <div className="space-y-2 px-5 pb-5 text-sm leading-relaxed text-muted">
                  {item.a && <p>{item.a}</p>}
                  {[...(item.list ? [{ title: "", list: item.list }] : []), ...(item.groups ?? [])].map((g) => (
                    <div key={g.title || "list"} className="space-y-1">
                      {g.title && <p className="font-semibold text-ink">{g.title}</p>}
                      <ul className="list-disc space-y-1 pl-5 marker:text-gold-500">
                        {g.list.map((l) => (
                          <li key={l}>{l}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {item.after && <p>{item.after}</p>}
                  <a href={`/faq#${category.id}`} className="inline-block pt-1 font-semibold text-brand-700 hover:underline">
                    More in {category.title} →
                  </a>
                </div>
              </details>
            ))}
          </div>
        </div>
      )}

      {searching && topics.length === 0 && found.length === 0 && (
        <div className={`mt-4 flex flex-col items-center p-10 text-center ${lightCard}`}>
          <Tile glyph="headset" size="lg" />
          <p className="mt-5 font-display text-lg font-bold text-ink">No results for “{query.trim()}”</p>
          <p className="mt-2 max-w-md text-sm text-muted">Our support team can help with this. Send us a message and we&apos;ll get back within 24 hours.</p>
          <a href="/contact#contact-form" className="mt-5 inline-flex h-11 items-center rounded-full bg-gold-400 px-6 text-sm font-semibold text-brand-950 hover:bg-gold-300">
            Contact support
          </a>
        </div>
      )}
    </div>
  );
}
