"use client";

import { useEffect, useState } from "react";

// Sticky clause navigation; highlights the clause currently being read.
export function TermsToc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const nodes = items.map((i) => document.getElementById(i.id)).filter((n): n is HTMLElement => n !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Terms sections" className="rounded-[1.5rem] bg-white p-5 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
      <p className="px-2 text-xs font-bold tracking-[0.18em] text-brand-700 uppercase">Quick navigation</p>
      <ol className="mt-3 max-h-[60vh] space-y-0.5 overflow-y-auto pr-1">
        {items.map((item, i) => {
          const on = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                className={`flex gap-3 rounded-xl px-2 py-2 text-sm transition ${on ? "bg-brand-950 font-semibold text-white" : "text-muted hover:bg-surface-muted hover:text-ink"}`}
              >
                <span className={`w-5 shrink-0 text-right tabular-nums ${on ? "text-gold-400" : "text-brand-500"}`}>{i + 1}.</span>
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
