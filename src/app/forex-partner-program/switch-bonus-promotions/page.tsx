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
import { links } from "@/content/site";
import { partnerBenefits, partnerLive, switchBonus } from "@/content/partner";

export const metadata: Metadata = {
  title: "Switch Bonus Promotion | Pipze Partner Program",
  description: switchBonus.headline,
};

function SwitchBonusCard() {
  return (
    <div className="rounded-[28px] border border-line bg-white p-7 shadow-xl shadow-black/20">
      <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">Switch Bonus</p>
      <p className="mt-3 font-display text-5xl font-bold text-ink">$60,000</p>
      <p className="mt-1 text-sm text-muted">maximum cash bonus</p>
      <div className="mt-6 rounded-2xl bg-surface-muted p-4">
        <p className="text-xs text-muted">Promotion period</p>
        <p className="mt-1 text-sm font-semibold text-ink">{switchBonus.period}</p>
      </div>
      <p className="mt-4 text-xs text-muted">*Terms and conditions apply</p>
    </div>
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
              <Reveal key={reward.title} delay={i * 90} className="flex flex-col rounded-[28px] border border-line bg-white p-8">
                <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">{reward.label}</p>
                <h3 className="mt-3 font-display text-2xl font-bold text-ink">{reward.title}</h3>
                <p className="mt-2 text-sm text-muted">{reward.text}</p>
                <ul className="mt-6 space-y-3">
                  {reward.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-400" />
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
          <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {switchBonus.requirements.map((req, i) => (
              <Reveal key={req.title} delay={i * 70} className="rounded-[24px] border border-line bg-white p-6">
                <dt className="font-display text-lg font-bold text-ink">{req.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{req.text}</dd>
              </Reveal>
            ))}
          </dl>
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
                <Reveal delay={i * 70} className="band-card h-full rounded-[24px] p-6">
                  <span className="grid size-10 place-items-center rounded-full bg-white font-display text-base font-bold text-brand-700">{i + 1}</span>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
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
              <li key={benefit} className="rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink">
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
