import type { ReactNode } from "react";
import { links, whyChoose } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { IconCard } from "@/components/ui/IconCard";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconPaths: Record<string, ReactNode> = {
  "Fast withdrawal and deposit": <path d="M7 7h11l-3-3M17 17H6l3 3" />,
  "Deep liquidity": <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />,
  "Fast order execution": <path d="M13 3 5 14h6l-1 7 8-11h-6z" />,
  "No Dealing Desk": <path d="M4 12h16M14 6l6 6-6 6" />,
  "Negative Balance Protection": <path d="M12 3 5 6v6c0 4 3 7.5 7 9 4-1.5 7-5 7-9V6zM9 12l2 2 4-4" />,
  "World-Class Customer Service": <path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3z" />,
};

// The Pipze ring logo as a faded watermark on the coloured cards.
function LogoWatermark({ className }: { className: string }) {
  return <PipzeMark ring className={`pointer-events-none absolute -z-10 ${className}`} />;
}

export function WhyChoose() {
  const [spreads, ...rest] = whyChoose;
  const satisfaction = rest[rest.length - 1];
  const smallItems = rest.slice(0, -1);

  return (
    <Section tone="muted" glow="none">
      <div className="flex flex-col items-center gap-6">
        <SectionHeading
          align="center"
          label="Why Pipze"
          title={
            <>
              Why Choose <span>Pipze</span>?
            </>
          }
          text="Trade the world with a true STP broker."
        />
        <ButtonLink href={links.register} className="rounded-full">
          Open Live Account
        </ButtonLink>
      </div>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li className="sm:col-span-2 lg:row-span-2">
          <Reveal className="h-full">
            <article className="group relative isolate flex h-full min-h-[22rem] flex-col overflow-hidden rounded-[1.75rem] bg-gold-400 p-7 text-brand-950 shadow-[0_24px_60px_-28px_rgb(217_154_0/0.6)] sm:min-h-[26rem] sm:p-10">
              <LogoWatermark className="-right-16 -bottom-20 size-72 text-brand-950/[0.07] transition duration-700 group-hover:rotate-12 sm:size-96" />
              <p className="font-display text-[6rem] leading-none font-medium tracking-tighter sm:text-[8.5rem]">
                0.0<span className="ml-1 font-serif text-5xl font-normal tracking-normal italic sm:text-6xl">pips</span>
              </p>
              <h3 className="mt-auto pt-10 font-display text-2xl font-semibold sm:text-[1.75rem]">{spreads.title}</h3>
              <p className="mt-2 max-w-sm text-base leading-relaxed text-brand-950/75">{spreads.text}</p>
            </article>
          </Reveal>
        </li>

        {smallItems.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={(i % 4) * 70} className="h-full">
              <IconCard icon={iconPaths[item.title]} title={item.title} text={item.text} />
            </Reveal>
          </li>
        ))}

        <li className="sm:col-span-2">
          <Reveal delay={140} className="h-full">
            <article className="group relative isolate flex h-full min-h-[14rem] flex-col justify-center overflow-hidden rounded-[1.75rem] bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] p-7 text-white shadow-[0_24px_60px_-28px_rgb(61_23_102/0.55)] sm:p-9">
              <LogoWatermark className="-right-10 -bottom-16 size-56 text-white/[0.08] transition duration-700 group-hover:rotate-12 sm:size-64" />
              <p className="font-display text-[5rem] leading-none font-semibold tracking-tighter sm:text-[6.5rem]">
                99.9<span className="ml-1 font-serif text-4xl font-normal tracking-normal italic sm:text-5xl">%</span>
              </p>
              <h3 className="mt-5 font-display text-xl font-semibold sm:text-2xl">{satisfaction.title}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">{satisfaction.text}</p>
            </article>
          </Reveal>
        </li>
      </ul>
    </Section>
  );
}
