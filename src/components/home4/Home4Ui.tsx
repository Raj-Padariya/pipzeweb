import type { CSSProperties, ReactNode } from "react";

export const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

/** Gold highlight that sweeps in behind a word. `onView` plays it when scrolled into view instead of on load. */
export function Mark({ children, delay = 0.3, onView = false }: { children: ReactNode; delay?: number; onView?: boolean }) {
  return (
    <span
      className={`h4-mark rounded-xl px-2 text-ink ${onView ? "h4-mark-view" : ""}`}
      style={{ "--h4-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </span>
  );
}

type PillIcon = "logo" | "arrow" | "eye";

function PillGlyph({ icon }: { icon: PillIcon }) {
  if (icon === "logo") {
    return <span className="-mt-[0.08em] text-[0.62em] leading-none font-extrabold text-white">p</span>;
  }
  if (icon === "arrow") {
    return (
      <svg viewBox="0 0 24 24" className="size-[0.5em]" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 6l12 12M18 8v10H8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="size-[0.52em]" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

/** Switch-shaped pill that sits at the end of a headline; its knob slides back and forth. */
export function TogglePill({ icon = "logo" }: { icon?: PillIcon }) {
  return (
    <span aria-hidden className="relative ml-2 inline-flex h-[0.92em] w-[1.9em] translate-y-[0.08em] items-center rounded-full border-[0.07em] border-ink bg-white p-[0.06em] align-middle">
      <span className="h4-knob flex aspect-square h-full items-center justify-center rounded-full bg-brand-700 text-white shadow-[0_4px_10px_rgb(95_37_158/0.35)]">
        <PillGlyph icon={icon} />
      </span>
      <span className="absolute top-1/2 right-[0.14em] size-[0.5em] -translate-y-1/2 rounded-full border-[0.06em] border-ink/25" />
    </span>
  );
}

type Corner = "tl" | "tr" | "br";

const notchLayout: Record<Corner, { box: string; round: string; pad: string; fillers: [string, string]; origin: string }> = {
  tl: { box: "top-0 left-0", round: "rounded-br-[22px]", pad: "pr-2.5 pb-2.5", fillers: ["top-0 left-full", "top-full left-0"], origin: "100% 100%" },
  tr: { box: "top-0 right-0", round: "rounded-bl-[22px]", pad: "pb-2.5 pl-2.5", fillers: ["top-0 right-full", "top-full right-0"], origin: "0% 100%" },
  br: { box: "right-0 bottom-0", round: "rounded-tl-[22px]", pad: "pt-2.5 pl-2.5", fillers: ["bottom-full right-0", "bottom-0 right-full"], origin: "0% 0%" },
};

/**
 * Cuts a page-coloured notch into a card's corner, with the two inverse-rounded joints
 * that make the card read as one folder-tab shape. The card must be `relative`.
 */
export function Notch({ corner, children, bg = "#ffffff" }: { corner: Corner; children?: ReactNode; bg?: string }) {
  const layout = notchLayout[corner];
  const joint = { background: `radial-gradient(circle at ${layout.origin}, transparent 21.5px, ${bg} 22px)` };

  return (
    <div className={`absolute z-10 ${layout.box} ${layout.round} ${layout.pad}`} style={{ background: bg }}>
      {children}
      <span aria-hidden className={`absolute size-[22px] ${layout.fillers[0]}`} style={joint} />
      <span aria-hidden className={`absolute size-[22px] ${layout.fillers[1]}`} style={joint} />
    </div>
  );
}

export function ArrowUpRight({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export function DarkPill({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
    >
      {children}
      <ArrowUpRight className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}
