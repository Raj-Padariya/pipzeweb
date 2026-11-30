import type { ReactNode } from "react";
import { links, startSteps } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { IconCard } from "@/components/ui/IconCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Line icons in startSteps order: sign up, verify, deposit, trade.
const stepIcons: ReactNode[] = [
  <path key="signup" d="M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM3 21c.8-3.6 3.6-6 7-6 1.4 0 2.7.4 3.8 1.1M18 14v6M15 17h6" />,
  <path key="verify" d="M12 3 4.5 6v5.5c0 4.3 3.2 8 7.5 9 4.3-1 7.5-4.7 7.5-9V6L12 3ZM8.8 12l2.3 2.3 4.2-4.6" />,
  <path key="deposit" d="M3 9a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM3 10.5h18M15.5 15.5H18M7 3h10" />,
  <path key="trade" d="M4 19h16M7 15V9M12 15V5M17 15v-4M5.5 9h3M10.5 5h3M15.5 11h3" />,
];

// Same backdrop as the Security of Funds panel: a soft wide wave with thin lavender and gold lines, a glow, and an inner hairline frame.
// Each card shifts the wave phase so the four read as one flowing band across the row.
function StepWaves({ index }: { index: number }) {
  const shift = index * 40;
  return (
    <>
      <svg viewBox="0 0 320 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d={`M-20 ${150 - shift / 8}C60 110 120 190 200 150S300 90 340 ${110 + shift / 10}`} fill="none" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="34" />
        <path d={`M-20 ${172 - shift / 10}C70 136 130 206 210 170S300 120 340 ${136 + shift / 12}`} fill="none" stroke="#b088ee" strokeOpacity="0.3" strokeWidth="1.2" />
        <path d={`M-20 ${126 - shift / 10}C64 92 126 160 204 124S300 64 340 ${84 + shift / 12}`} fill="none" stroke="#fdce2a" strokeOpacity="0.3" strokeWidth="1" />
      </svg>
      <div className="absolute -top-16 -right-10 size-44 rounded-full bg-brand-400/25 blur-3xl transition duration-500 group-hover:bg-gold-400/20" />
      <div className="absolute inset-2 rounded-[1.4rem] border border-white/12" />
    </>
  );
}

export function StartSteps() {
  return (
    <Section tone="light">
      <SectionHeading
        align="center"
        label="Get Started"
        eyebrow="Fast & Powerful Trading Platform"
        title={
          <>
            Start trading in Minutes with <span>Pipze Forex Trading Broker</span>.
          </>
        }
      />

      <ol aria-label="Steps to start trading" className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {startSteps.map((step, i) => (
          <li key={step.title} className="relative">
            <Reveal delay={i * 90} className="h-full">
              <IconCard
                tone="dark"
                icon={stepIcons[i]}
                title={step.title}
                text={step.text}
                badge={`Step ${i + 1}`}
                background={<StepWaves index={i} />}
              />
            </Reveal>
            {i < startSteps.length - 1 && (
              <span
                aria-hidden
                className="absolute top-1/2 -right-[1.1rem] z-10 hidden size-9 -translate-y-1/2 place-items-center rounded-full bg-gold-400 text-brand-950 shadow-[0_8px_20px_-6px_rgb(253_206_42/0.8)] ring-4 ring-white lg:grid"
              >
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8h10m-4-4 4 4-4 4" />
                </svg>
              </span>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-12 flex justify-center">
        <ButtonLink href={links.register} className="rounded-full">
          Get started
        </ButtonLink>
      </div>
    </Section>
  );
}
