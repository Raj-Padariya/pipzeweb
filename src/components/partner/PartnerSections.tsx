import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PartnerIncomeCalculator } from "@/components/partner/PartnerIncomeCalculator";
import { links } from "@/content/site";
import { partnerFastestGrowing, partnerJourney, partnerStats, whySwitch } from "@/content/partner";

/** Light hero aside: the four-step partner journey from the live hero. */
export function PartnerJourneyCard() {
  return (
    <div className="rounded-[28px] border border-line bg-white p-7 shadow-xl shadow-black/20">
      <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">How it works</p>
      <ol className="mt-5 space-y-3">
        {partnerJourney.map((step, i) => (
          <li key={step} className="flex items-center gap-4 rounded-2xl bg-surface-muted p-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-700 font-display text-sm font-bold text-white">{i + 1}</span>
            <span className="text-sm font-semibold text-ink">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function PartnerStatsBand() {
  return (
    <Section tone="dark" glow="top">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col items-start">
          <SectionHeading
            align="left"
            eyebrow="Fastest Growing"
            title={
              <>
                Join the fastest growing <span>partner program</span>
              </>
            }
            text={partnerFastestGrowing}
          />
          <ButtonLink href={links.register} size="lg" className="mt-8">
            Join
          </ButtonLink>
        </div>
        <dl className="grid grid-cols-2 gap-4">
          {partnerStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 70} className="band-card rounded-[24px] p-6">
              <dt className="text-xs text-muted">{stat.prefix || " "}</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-accent sm:text-3xl">{stat.value}</dd>
              <dd className="mt-2 text-sm text-muted">{stat.label}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}

export function PartnerIncomeSection() {
  return (
    <Section tone="light" id="income" className="scroll-mt-20">
      <SectionHeading
        align="left"
        eyebrow="Calculate Your Income with Pipze"
        title={
          <>
            Curious about your <span>potential earnings?</span>
          </>
        }
        text="Use the slider to estimate your average monthly income based on the number of active clients you bring to Pipze."
      />
      <div className="mt-12">
        <PartnerIncomeCalculator />
      </div>
    </Section>
  );
}

export function WhySwitchBand() {
  return (
    <Section tone="dark" glow="top">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
        <SectionHeading
          align="left"
          eyebrow="Empowering Traders Worldwide"
          title={
            <>
              Why switch to <span>Pipze?</span>
            </>
          }
          text={whySwitch.text}
        />
        <div className="grid grid-cols-2 gap-3">
          {whySwitch.points.map((point, i) => (
            <Reveal key={point} delay={i * 60} className="band-card flex items-center gap-3 rounded-[20px] p-5">
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-brand-700">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} className="size-4">
                  <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-sm font-semibold text-ink">{point}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
