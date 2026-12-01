import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
  /** Home-page style: a small muted label over a full-width hairline, then a plain accent eyebrow and a wide heading. */
  label?: string;
};

export function SectionHeading({ eyebrow, title, text, align = "left", label }: SectionHeadingProps) {
  // Left-aligned inner-page headings borrow the home layout: their eyebrow becomes the muted label over the hairline.
  const hairlineLabel = label ?? (align === "left" ? eyebrow : undefined);
  const accentEyebrow = label ? eyebrow : undefined;

  if (hairlineLabel && label && align === "center") {
    // Centred variant: the label sits between two short rules instead of over a full-width hairline.
    return (
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="flex items-center gap-4">
          <span aria-hidden className="h-px w-10 bg-gradient-to-r from-transparent to-brand-400 sm:w-16" />
          <span className="text-sm font-semibold tracking-[0.2em] text-muted uppercase">{hairlineLabel}</span>
          <span aria-hidden className="h-px w-10 bg-gradient-to-l from-transparent to-brand-400 sm:w-16" />
        </div>
        {accentEyebrow && <span className="mt-5 text-base font-semibold text-accent sm:text-lg">{accentEyebrow}</span>}
        <h2 className={`section-title text-[1.9rem] leading-[1.12] font-bold text-ink sm:text-[2.6rem] ${accentEyebrow ? "mt-3" : "mt-5"}`}>{title}</h2>
        {text && <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">{text}</p>}
      </Reveal>
    );
  }

  if (hairlineLabel) {
    return (
      <Reveal className="flex flex-col">
        <div className="border-b border-line pb-4">
          <span className="text-base font-medium tracking-wide text-muted sm:text-lg">{hairlineLabel}</span>
        </div>
        {accentEyebrow && <span className="mt-6 text-base font-semibold text-accent sm:text-lg">{accentEyebrow}</span>}
        <h2 className={`section-title max-w-5xl text-[1.9rem] leading-[1.12] font-bold text-ink sm:text-[2.6rem] ${accentEyebrow ? "mt-3" : "mt-6"}`}>{title}</h2>
        {text && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{text}</p>}
      </Reveal>
    );
  }

  const alignClass = align === "center" ? "mx-auto text-center items-center" : "items-start";
  return (
    <Reveal className={`flex max-w-3xl flex-col gap-3 ${alignClass}`}>
      {eyebrow && <span className="text-base font-semibold text-accent sm:text-lg">{eyebrow}</span>}
      <h2 className="section-title text-[1.9rem] leading-[1.12] font-bold text-ink sm:text-[2.6rem]">{title}</h2>
      {text && <p className="mt-1 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{text}</p>}
    </Reveal>
  );
}
