import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhySwitchBand } from "@/components/partner/PartnerSections";
import { IconTile, Line, ScenePanel, darkCard, goldBadge, icons, lightCard, type IconName } from "@/components/academy/AcademyArt";
import { IconCard } from "@/components/ui/IconCard";
import { Ribbons } from "@/components/home5/Platforms";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { links } from "@/content/site";
import { partnerBenefits, partnerLive, switchBonus } from "@/content/partner";

export const metadata: Metadata = {
  title: "Switch Bonus Promotion | Pipze Partner Program",
  description: switchBonus.headline,
};

// Matches switchBonus.requirements order: registration, deposit, trading activity, period.
const requirementIcons: IconName[] = ["userPlus", "wallet", "signals", "calendar"];
const stepIcons: IconName[] = ["userPlus", "document", "link", "coins"];

/** Hero aside: old broker → Pipze switch, with the bonus ticket and promotion period. */
function SwitchBonusCard() {
  return (
    <ScenePanel id="switch-bonus" decorative={false}>
      <div aria-hidden className="flex items-center justify-between gap-3">
        <span className="grid size-14 place-items-center rounded-2xl bg-white/10 text-white/60 ring-1 ring-white/15">
          <Line name="building" className="size-7" />
        </span>
        <span className="flex flex-1 items-center gap-1.5">
          <span className="h-px flex-1 border-t border-dashed border-white/30" />
          <span className={`size-10 ${goldBadge}`}>
            <Line name="swap" className="size-5" />
          </span>
          <span className="h-px flex-1 border-t border-dashed border-gold-400/60" />
        </span>
        <span className="grid size-14 place-items-center rounded-2xl bg-gold-400 text-brand-950 shadow-[0_12px_24px_-10px_rgb(253_206_42/0.9)]">
          <PipzeMark className="size-9" />
        </span>
      </div>
      <div className="relative mt-6 overflow-hidden rounded-[1.4rem] bg-white p-6 text-brand-950 shadow-[0_24px_40px_-20px_rgb(20_6_40/0.8)]">
        <PipzeMark className="pointer-events-none absolute -right-6 -bottom-8 size-32 text-brand-950/[0.05]" />
        <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">Switch Bonus</p>
        <p className="mt-3 font-display text-5xl font-bold">$60,000</p>
        <p className="mt-1 text-sm text-brand-900/70">maximum cash bonus</p>
        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-gold-400 p-4">
          <Line name="calendar" className="size-5 shrink-0" />
          <div>
            <p className="text-xs text-brand-950/70">Promotion period</p>
            <p className="mt-0.5 text-sm font-semibold">{switchBonus.period}</p>
          </div>
        </div>
      </div>
      <p className="mt-4 text-xs text-white/60">*Terms and conditions apply</p>
    </ScenePanel>
  );
}

export default function SwitchBonusPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Partner Program", href: "/forex-partner-program/pipze-overview" }, { label: "Switch Bonus Promotion" }]}
          eyebrow="Switch Bonus Promotion"
          title={
            <>
              Earn up to <span>$60,000 in cash</span>
            </>
          }
          text="When you switch your affiliate or IB business to Pipze from another broker."
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Start Earning
              </ButtonLink>
              <ButtonLink href="#how-it-works" variant="outline" size="lg">
                How it works
              </ButtonLink>
            </>
          }
          aside={<SwitchBonusCard />}
        />

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="Dual Rewards"
            title={
              <>
                Deposit $3,000+ and unlock <span>both rewards</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {switchBonus.rewards.map((reward, i) => (
              <Reveal
                key={reward.title}
                delay={i * 90}
                className={`group relative isolate flex flex-col overflow-hidden p-8 ${
                  i === 0 ? "rounded-[1.75rem] bg-gold-400 text-brand-950 shadow-[0_30px_50px_-30px_rgb(201_143_0/0.8)] transition duration-300 hover:-translate-y-1" : lightCard
                }`}
              >
                <PipzeMark className={`pointer-events-none absolute -right-8 -bottom-10 -z-10 size-44 transition duration-500 group-hover:rotate-6 ${i === 0 ? "text-brand-950/[0.07]" : "text-brand-500/[0.07]"}`} />
                <div className="flex items-center justify-between gap-3">
                  <p className={`rounded-full px-3 py-1 text-xs font-bold tracking-[0.16em] uppercase ${i === 0 ? "bg-brand-950 text-gold-400" : "bg-brand-700/10 text-brand-700"}`}>{reward.label}</p>
                  {i === 0 ? (
                    <span className="grid size-14 place-items-center rounded-2xl bg-brand-950 text-gold-400">
                      <Line name="percent" className="size-7" />
                    </span>
                  ) : (
                    <IconTile name="coins" />
                  )}
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">{reward.title}</h3>
                <p className={`mt-2 text-sm ${i === 0 ? "text-brand-950/75" : "text-muted"}`}>{reward.text}</p>
                <ul className="mt-6 space-y-3">
                  {reward.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed">
                      <span aria-hidden className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${i === 0 ? "bg-brand-950 text-gold-400" : "bg-gold-400 text-brand-950"}`}>
                        <Line name="check" strokeWidth={3} className="size-3" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Section>

        <WhySwitchBand />

        <Section tone="light" id="how-it-works" className="scroll-mt-20">
          <SectionHeading
            align="left"
            eyebrow="How It Works"
            title={
              <>
                What counts as a <span>qualified client</span>
              </>
            }
            text={switchBonus.qualifiedClient}
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {switchBonus.requirements.map((req, i) => (
              <li key={req.title}>
                <Reveal delay={i * 70} className="h-full">
                  <IconCard icon={icons[requirementIcons[i]]} title={req.title} text={req.text} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="center"
            eyebrow="Claim Your Switch Bonus"
            title={
              <>
                Four steps to your <span>cash bonus</span>
              </>
            }
          />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {switchBonus.steps.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 70} className={`group h-full p-6 ${darkCard}`}>
                  <Ribbons id={`switch-step-${i}`} tone="dark" className="inset-0 h-full w-full" />
                  <div className="flex items-center justify-between gap-3">
                    <span className={`size-10 text-base ${goldBadge}`}>{i + 1}</span>
                    <IconTile name={stepIcons[i]} size="sm" tone="dark" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href={partnerLive.switchBonusForm} size="lg">
              Opt-In Form
            </ButtonLink>
            <ButtonLink href={links.register} variant="outline" size="lg">
              Register as Partner
            </ButtonLink>
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="Pipze Partner Program Benefits"
            title={
              <>
                Bespoke solutions for your <span>business</span>
              </>
            }
            text="Besides having a Partner Account, you will enjoy bespoke solutions to meet your business needs and objectives."
          />
          <ul className="mt-12 flex flex-wrap gap-3">
            {partnerBenefits.map((benefit) => (
              <li key={benefit} className="inline-flex items-center gap-2.5 rounded-full bg-white py-2 pr-5 pl-2 text-sm font-semibold text-ink shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] ring-1 ring-brand-300/40">
                <span aria-hidden className={`size-7 ${goldBadge}`}>
                  <Line name="check" strokeWidth={3} className="size-3.5" />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
