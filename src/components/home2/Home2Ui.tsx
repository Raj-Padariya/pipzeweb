import type { ReactNode } from "react";
import { ArrowIcon } from "./Home2More";

type Tone = "dark" | "light";

export function Title({ children, tone = "dark", className = "" }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <h2 className={`font-display text-[2.2rem] leading-[1.06] font-semibold tracking-tight text-balance sm:text-5xl ${tone === "dark" ? "text-white" : "text-ink"} ${className}`}>
      {children}
    </h2>
  );
}

export function Accent({ children, tone = "dark" }: { children: ReactNode; tone?: Tone }) {
  return <em className={`font-serif font-medium italic ${tone === "dark" ? "text-gold-400" : "text-brand-700"}`}>{children}</em>;
}

const externalProps = { target: "_blank", rel: "noopener noreferrer" } as const;

export function PillLink({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? externalProps : {})}
      className="group inline-flex min-h-14 w-fit items-center gap-3 rounded-full bg-gold-400 py-1.5 pr-1.5 pl-7 text-base font-semibold text-ink transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
    >
      {children}
      <span className="grid size-11 place-items-center rounded-full bg-ink text-gold-400 transition group-hover:translate-x-0.5">
        <ArrowIcon />
      </span>
    </a>
  );
}

export function GhostLink({ href, children, tone = "dark" }: { href: string; children: ReactNode; tone?: Tone }) {
  const toneClass =
    tone === "dark"
      ? "border-white/30 text-white hover:border-white hover:bg-white/10 focus-visible:outline-gold-400"
      : "border-ink/20 text-ink hover:border-brand-700 hover:text-brand-700 focus-visible:outline-brand-700";
  return (
    <a href={href} className={`inline-flex min-h-14 items-center rounded-full border px-7 text-base font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 ${toneClass}`}>
      {children}
    </a>
  );
}

/** Purple/gold glow used behind every dark home-2 band. */
export function DarkGlow() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 -z-10 bg-[radial-gradient(46rem_26rem_at_85%_0%,rgb(133_71_194/0.35),transparent_70%),radial-gradient(30rem_20rem_at_0%_100%,rgb(253_206_42/0.08),transparent_70%)]"
    />
  );
}

/** Faint purple grid used behind light home-2 bands. */
export function LightGrid() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 -z-10 bg-[linear-gradient(rgb(95_37_158/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(95_37_158/0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,#000,transparent_70%)]"
    />
  );
}
