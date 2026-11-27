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
  if (label) {
    return (
      <Reveal className="flex flex-col">
        <div className="border-b border-line pb-4">
          <span className="text-base font-medium tracking-wide text-muted sm:text-lg">{label}</span>
        </div>
        {eyebrow && <span className="mt-6 text-base font-semibold text-accent sm:text-lg">{eyebrow}</span>}
        <h2 className="section-title mt-3 max-w-5xl text-[1.9rem] leading-[1.12] font-bold text-ink sm:text-[2.6rem]">{title}</h2>
        {text && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{text}</p>}
      </Reveal>
    );
  }

  const alignClass = align === "center" ? "mx-auto text-center items-center" : "items-start";
  return (
    <Reveal className={`flex max-w-3xl flex-col gap-4 ${alignClass}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-title text-[2rem] leading-[1.08] font-bold text-ink sm:text-5xl">{title}</h2>
      {text && <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{text}</p>}
    </Reveal>
  );
}
