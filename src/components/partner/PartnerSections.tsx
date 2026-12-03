import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Ribbons } from "@/components/home5/Platforms";
import { IconTile, Line, ScenePanel, darkCard, goldBadge, type IconName } from "@/components/academy/AcademyArt";
import { PartnerIncomeCalculator } from "@/components/partner/PartnerIncomeCalculator";
import { links } from "@/content/site";
import { partnerFastestGrowing, partnerJourney, partnerStats, whySwitch } from "@/content/partner";

const journeyIcons: IconName[] = ["userPlus", "document", "link", "coins"];
const statIcons: IconName[] = ["users", "dollar", "signals", "globe"];

/** Hero aside: a commission ticket over the four-step partner journey from the live hero. */
export function PartnerJourneyCard() {
  return (
    <ScenePanel id="partner-journey" decorative={false}>
      <div aria-hidden className="relative flex items-center gap-4 rounded-[1.4rem] bg-gold-400 p-5 text-brand-950 shadow-[0_24px_40px_-20px_rgb(201_143_0/0.8)]">
        <span className="absolute top-1/2 -left-3 size-6 -translate-y-1/2 rounded-full bg-brand-900" />
        <span className="absolute top-1/2 -right-3 size-6 -translate-y-1/2 rounded-full bg-brand-900" />
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-950 text-gold-400">
          <Line name="percent" />
        </span>
        <div className="flex-1 border-l border-dashed border-brand-950/30 pl-4">
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase opacity-70">Commission</p>
          <p className="font-display text-3xl leading-none font-bold">46%</p>
        </div>
        <Line name="signals" className="size-8" />
      </div>
      <p className="mt-6 text-xs font-bold tracking-[0.16em] text-gold-400 uppercase">How it works</p>
      <ol className="mt-4 space-y-2.5">
        {partnerJourney.map((step, i) => (
          <li key={step} className="flex items-center gap-4 rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/10">
            <span className={`size-9 text-sm ${goldBadge}`}>{i + 1}</span>
            <span className="flex-1 text-sm font-semibold text-white">{step}</span>
            <IconTile name={journeyIcons[i]} size="sm" tone="dark" />
          </li>
        ))}
      </ol>
    </ScenePanel>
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
            <Reveal key={stat.label} delay={i * 70} className={`group p-6 ${i === 0 ? "rounded-[1.75rem] bg-gold-400 text-brand-950 transition duration-300 hover:-translate-y-1" : darkCard}`}>
              {i > 0 && <Ribbons id={`partner-stat-${i}`} tone="dark" className="inset-0 h-full w-full" />}
              {i === 0 ? (
                <span className="grid size-10 place-items-center rounded-xl bg-brand-950 text-gold-400">
                  <Line name={statIcons[i]} className="size-5" />
                </span>
              ) : (
                <IconTile name={statIcons[i]} size="sm" tone="dark" />
              )}
              <dt className={`mt-5 text-xs ${i === 0 ? "text-brand-950/70" : "text-white/60"}`}>{stat.prefix || " "}</dt>
              <dd className={`mt-1 font-display text-2xl font-bold sm:text-3xl ${i === 0 ? "text-brand-950" : "text-gold-400"}`}>{stat.value}</dd>
              <dd className={`mt-2 text-sm ${i === 0 ? "text-brand-950/70" : "text-white/70"}`}>{stat.label}</dd>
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
            <Reveal key={point} delay={i * 60} className={`flex items-center gap-3 p-5 ${darkCard}`}>
              <span aria-hidden className={`size-8 ${goldBadge}`}>
                <Line name="check" strokeWidth={3} className="size-4" />
              </span>
              <span className="text-sm font-semibold text-white">{point}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
