/** Numbered clause cards for promotion terms / rules. */
export function NumberedTerms({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ol className={`grid gap-4 ${className}`}>
      {items.map((t, i) => (
        <li key={t} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-brand-300/40">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-950 font-display text-sm font-bold text-gold-400 tabular-nums">
            {String(i + 1).padStart(2, "0")}
          </span>
          <p className="text-sm leading-relaxed text-muted">{t}</p>
        </li>
      ))}
    </ol>
  );
}
