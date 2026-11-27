import Image from "next/image";
import { links } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PULSE_CYCLE_S, WhyChooseGrid } from "./WhyChooseGrid";

// Connector lines from the logo down to the centre of each of the 4 desktop columns (viewBox 0 0 1000 110).
const COLUMN_X = [125, 375, 625, 875];
const connector = (x: number) => `M500 0 C500 55 ${x} 45 ${x} 104`;

export function WhyChoose() {
  return (
    <Section tone="dark" glow="top">
      <SectionHeading
        label="Why Pipze"
        title={
          <>
            Why Choose <span>Pipze</span>?
          </>
        }
        text="Trade the world with a true STP broker."
      />

      <div className="relative mt-14">
        {/* Logo node: rotating gradient ring, plus a halo that beats each time a pulse leaves it. */}
        <Reveal className="relative z-10 flex justify-center">
          <div className="relative">
            <div aria-hidden className="absolute -inset-4 animate-[pulse_1s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(253_206_42/0.35),transparent)] blur-md motion-reduce:animate-none" />
            <div className="relative overflow-hidden rounded-full p-[3px] shadow-[0_0_60px_-6px_rgb(133_71_194/0.9),0_0_30px_-10px_rgb(253_206_42/0.8)]">
              <div
                aria-hidden
                className="absolute top-1/2 left-1/2 -mt-40 -ml-40 size-80 animate-[hero-orbit_4s_linear_infinite] bg-[conic-gradient(from_0deg,#fdce2a,#8547c2,#5f259e,#fdce2a,#b088ee,#fdce2a)] motion-reduce:animate-none"
              />
              <div className="relative flex h-20 items-center rounded-full bg-white px-10 sm:h-24 sm:px-14">
                <Image src="/images/logo-dark.svg" alt="Pipze" width={166} height={40} className="h-9 w-auto sm:h-11" />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Desktop: dashed connectors; a glowing pulse runs down each one in turn and lights the card it lands on. */}
        <svg aria-hidden viewBox="0 0 1000 110" preserveAspectRatio="none" className="-mt-1 hidden h-24 w-full overflow-visible lg:block">
          <defs>
            <linearGradient id="why-connector" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fdce2a" />
              <stop offset="1" stopColor="#8547c2" />
            </linearGradient>
            <radialGradient id="why-pulse">
              <stop offset="0" stopColor="#fff7d1" />
              <stop offset="0.4" stopColor="#fdce2a" />
              <stop offset="1" stopColor="rgb(253 206 42 / 0)" />
            </radialGradient>
          </defs>
          {COLUMN_X.map((x, i) => (
            <g key={x}>
              <path d={connector(x)} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <path
                d={connector(x)}
                fill="none"
                stroke="url(#why-connector)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                vectorEffect="non-scaling-stroke"
                className="animate-flow-dash motion-reduce:animate-none"
              />
              <circle cx={x} cy="104" r="3.5" fill="#fdce2a" className="animate-pulse" />
              <ellipse rx="9" ry="10" fill="url(#why-pulse)" opacity="0" className="motion-reduce:hidden">
                <animateMotion dur={`${PULSE_CYCLE_S}s`} begin={`${i}s`} repeatCount="indefinite" path={connector(x)} keyPoints="0;1;1" keyTimes="0;0.25;1" calcMode="linear" />
                <animate attributeName="opacity" dur={`${PULSE_CYCLE_S}s`} begin={`${i}s`} repeatCount="indefinite" values="1;1;0;0" keyTimes="0;0.25;0.27;1" />
              </ellipse>
            </g>
          ))}
        </svg>
        {/* Phone/tablet: one dashed line under the logo. */}
        <svg aria-hidden viewBox="0 0 2 48" className="mx-auto -mt-1 h-12 w-0.5 lg:hidden">
          <path d="M1 0V48" stroke="#fdce2a" strokeWidth="2" strokeDasharray="6 6" className="animate-flow-dash motion-reduce:animate-none" />
        </svg>

        <WhyChooseGrid />
      </div>

      <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <ButtonLink href={links.register} size="lg" className="rounded-full">
          Open Live Account
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
