/** `list` holds bullet points shown after `a`; `groups` are titled bullet lists after that; `after` is a closing line below them. */
export type FaqItem = { q: string; a: string; list?: string[]; groups?: { title: string; list: string[] }[]; after?: string };

function Bullets({ points }: { points: string[] }) {
  return (
    <ul className="space-y-1.5">
      {points.map((point) => (
        <li key={point} className="flex gap-2">
          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-400" />
          {point}
        </li>
      ))}
    </ul>
  );
}

export function Faq({ items }: { items: FaqItem[] }) {
  const half = Math.ceil(items.length / 2);
  const columns = [items.slice(0, half), items.slice(half)];

  return (
    <div className="mx-auto mt-12 grid max-w-6xl gap-3 lg:grid-cols-2 lg:items-start">
      {columns.map((col, ci) => (
        <div key={ci} className="flex flex-col gap-3">
          {col.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-line bg-surface-muted transition open:bg-white open:shadow-[0_18px_40px_-30px_rgb(95_37_158/0.6)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-base font-semibold text-ink focus-visible:outline-2 focus-visible:outline-brand-700 sm:px-6 [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-brand-700 ring-1 ring-line transition group-open:rotate-45 group-open:bg-gold-400 group-open:text-brand-950 group-open:ring-gold-400"
                >
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M8 3v10M3 8h10" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <div className="space-y-2 px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6">
                {item.a && <p>{item.a}</p>}
                {item.list && <Bullets points={item.list} />}
                {item.groups?.map((group) => (
                  <div key={group.title} className="space-y-1.5 pt-1">
                    <p className="font-semibold text-ink">{group.title}</p>
                    <Bullets points={group.list} />
                  </div>
                ))}
                {item.after && <p>{item.after}</p>}
              </div>
            </details>
          ))}
        </div>
      ))}
    </div>
  );
}
