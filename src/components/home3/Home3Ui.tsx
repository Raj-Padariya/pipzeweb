import type { ReactNode } from "react";

export const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

export function Icon({ children, className = "size-5" }: { children: ReactNode; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className}>
      {children}
    </svg>
  );
}

export const ArrowIcon = ({ className = "size-4" }: { className?: string }) => (
  <Icon className={className}>
    <path d="M5 12h14m-5-5 5 5-5 5" />
  </Icon>
);

/** Small rounded label, e.g. "MetaTrader 5". */
export function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/80 backdrop-blur ${className}`}>
      {children}
    </span>
  );
}

/** Centred section heading; `accent` is rendered with the gold gradient. */
export function Heading({ before, accent, after = "", sub, className = "" }: { before: string; accent: string; after?: string; sub?: string; className?: string }) {
  return (
    <div className={`text-center ${className}`}>
      <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
        {before} <span className="h3-grad">{accent}</span>
        {after}
      </h2>
      {sub && <p className="mx-auto mt-4 max-w-xl text-base text-white/60">{sub}</p>}
    </div>
  );
}

/**
 * Rounded frame with hairline guide lines that run past its corners, and a dot on each corner —
 * the "blueprint" box used in the reference video.
 */
export function GuideFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  const dot = "absolute size-1.5 rounded-full bg-white/80";
  return (
    <div className={`relative ${className}`}>
      <span aria-hidden className="pointer-events-none absolute inset-x-[-100vw] top-0 h-px bg-white/[0.07]" />
      <span aria-hidden className="pointer-events-none absolute inset-x-[-100vw] bottom-0 h-px bg-white/[0.07]" />
      <span aria-hidden className="pointer-events-none absolute inset-y-[-6rem] left-0 w-px bg-white/[0.07]" />
      <span aria-hidden className="pointer-events-none absolute inset-y-[-6rem] right-0 w-px bg-white/[0.07]" />
      <span aria-hidden className={`${dot} -top-[3px] -left-[3px]`} />
      <span aria-hidden className={`${dot} -top-[3px] -right-[3px]`} />
      <span aria-hidden className={`${dot} -bottom-[3px] -left-[3px]`} />
      <span aria-hidden className={`${dot} -right-[3px] -bottom-[3px]`} />
      {children}
    </div>
  );
}
