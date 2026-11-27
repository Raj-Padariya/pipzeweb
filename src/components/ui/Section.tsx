import type { ReactNode } from "react";

type SectionTone = "dark" | "light" | "muted";

// light/muted alternate the light surfaces; dark scopes the dark palette onto everything inside.
const tones: Record<SectionTone, string> = {
  dark: "theme-dark bg-brand-950 text-ink",
  light: "bg-surface text-ink",
  muted: "bg-surface-muted text-ink",
};

type SectionProps = {
  children: ReactNode;
  tone?: SectionTone;
  id?: string;
  className?: string;
  containerClassName?: string;
  glow?: "top" | "center" | "none";
};

export function Section({ children, tone = "light", id, className = "", containerClassName = "", glow = "none" }: SectionProps) {
  // overflow-clip (not hidden) so position:sticky scenes inside a section still pin to the viewport.
  return (
    <section id={id} data-tone={tone} className={`relative isolate overflow-clip py-16 sm:py-20 ${tones[tone]} ${className}`}>
      {tone === "dark" && <div aria-hidden className="dark-wash absolute inset-0 -z-20" />}
      {glow === "top" && (
        <div aria-hidden className="glow absolute -top-72 left-1/2 -z-10 h-[36rem] w-[min(80rem,140%)] -translate-x-1/2 [--glow-color:var(--section-glow)]" />
      )}
      {glow === "center" && (
        <div aria-hidden className="glow absolute top-1/2 left-1/2 -z-10 size-[48rem] -translate-1/2 [--glow-color:rgb(110_51_176/0.3)]" />
      )}
      <div className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${containerClassName}`}>{children}</div>
    </section>
  );
}
