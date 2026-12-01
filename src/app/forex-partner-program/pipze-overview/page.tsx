import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PartnerIncomeSection, PartnerJourneyCard, PartnerStatsBand } from "@/components/partner/PartnerSections";
import { links } from "@/content/site";
import { partnerInstruments, partnerIntro, partnerModels, partnerReasons, partnerSteps } from "@/content/partner";

export const metadata: Metadata = {
  title: "Pipze Forex Partner Program | Overview",
  description: partnerIntro.commission,
};

export default function PartnerOverviewPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Partner Program" }]}
          eyebrow="Pipze Partner Program"
          title={
            <>
              Earn up to <span>46% commission</span>
            </>
          }
          text={
            <>
              {partnerIntro.commission} {partnerIntro.network}
            </>
          }
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Register
              </ButtonLink>
              <ButtonLink href={links.login} variant="outline" size="lg">
                Login
              </ButtonLink>
            </>
          }
          aside={<PartnerJourneyCard />}
        />

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="How To Start Earning With Pipze"
            title={
              <>
                You earn part of the <span>trading cost</span>
              </>
            }
            text="You earn part of the trading cost that clients pay to the platform — and when your friend refers someone new, you earn even more."
          />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {partnerSteps.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 70} className="h-full rounded-[24px] border border-line bg-white p-6">
                  <span className="font-display text-sm font-bold text-brand-700">Step {i + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <PartnerStatsBand />

        <PartnerIncomeSection />

        <Section tone="dark" glow="top">
          <SectionHeading
            align="center"
            eyebrow="Choose Your Partnership Model"
            title={
              <>
                Select a program built for <span>your success</span>
              </>
            }
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
            {partnerModels.map((model, i) => (
              <Reveal key={model.title} delay={i * 90} className="band-card flex flex-col rounded-[28px] p-8">
                <p className="text-xs font-bold tracking-[0.16em] text-accent uppercase">{model.title}</p>
                <h3 className="mt-3 font-display text-2xl font-bold text-ink">{model.headline}</h3>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {model.audience.map((who) => (
                    <li key={who} className="flex items-center gap-2.5 text-sm text-muted">
                      <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-gold-400" />
                      {who}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-line pt-5 font-display text-lg font-bold text-ink">{model.highlight}</p>
                <ButtonLink href={links.register} size="lg" className="mt-6 self-start">
                  Signup Now
                </ButtonLink>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="What You Get as a Pipze Partner"
            title={
              <>
                Clients trade a wide range of <span>instruments</span>
              </>
            }
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {partnerInstruments.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={i * 60} className="h-full rounded-[24px] border border-line bg-white p-6">
                  <h3 className="font-display text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="left"
            eyebrow="6 Reasons to Partner with Pipze"
            title={
              <>
                Bespoke solutions for your <span>business</span>
              </>
            }
            text="Besides having a Partner Account, you will enjoy bespoke solutions to meet your business needs and objectives."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partnerReasons.map((reason, i) => (
              <Reveal key={reason.title} delay={(i % 3) * 70} className="band-card rounded-[24px] p-6">
                <h3 className="font-display text-lg font-bold text-ink">{reason.title}</h3>
                {reason.points.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {reason.points.map((point) => (
                      <li key={point} className="text-sm text-muted">
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="light">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
            <SectionHeading
              align="left"
              eyebrow="Get Started"
              title={
                <>
                  Get started with <span>Pipze</span>
                </>
              }
              text="Earn up to 46% revenue share or $10 per verified signup. Choose the plan that suits your business goals."
            />
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href={links.register} size="lg">
                Become a partner
              </ButtonLink>
              <ButtonLink href="/forex-partner-program/introducing-broker" variant="outline" size="lg">
                IB Program
              </ButtonLink>
            </div>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
