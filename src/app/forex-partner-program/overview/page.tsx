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
import { IconTile, Line, darkCard, goldBadge, icons, type IconName } from "@/components/academy/AcademyArt";
import { IconCard } from "@/components/ui/IconCard";
import { Ribbons } from "@/components/home5/Platforms";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { links } from "@/content/site";
import { partnerInstruments, partnerIntro, partnerModels, partnerReasons, partnerSteps } from "@/content/partner";

export const metadata: Metadata = {
  title: "Pipze Forex Partner Program | Overview",
  description: partnerIntro.commission,
};

const stepIcons: IconName[] = ["layers", "megaphone", "dashboard", "wallet"];
// Matches partnerInstruments order: metals, crypto, shares, commodities, forex.
const instrumentIcons: IconName[] = ["gold", "bitcoin", "building", "oil", "currency"];
const reasonIcons: IconName[] = ["coins", "dashboard", "megaphone", "award", "headset", "banners"];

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
                <Reveal delay={i * 70} className="h-full">
                  <IconCard icon={icons[stepIcons[i]]} badge={`Step ${i + 1}`} title={step.title} text={step.text} />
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
              <Reveal
                key={model.title}
                delay={i * 90}
                className={`group relative isolate flex flex-col overflow-hidden rounded-[1.75rem] p-8 transition duration-300 hover:-translate-y-1 ${
                  i === 0 ? "bg-gold-400 text-brand-950 shadow-[0_30px_50px_-30px_rgb(201_143_0/0.8)]" : "bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] text-white ring-1 ring-white/10"
                }`}
              >
                {i > 0 && <Ribbons id="partner-model-ib" tone="dark" className="inset-0 h-full w-full" />}
                <PipzeMark className={`pointer-events-none absolute -right-8 -bottom-10 -z-10 size-44 transition duration-500 group-hover:rotate-6 ${i === 0 ? "text-brand-950/[0.07]" : "text-white/[0.07]"}`} />
                <div className="flex items-center justify-between gap-3">
                  <p className={`rounded-full px-3 py-1 text-xs font-bold tracking-[0.16em] uppercase ${i === 0 ? "bg-brand-950 text-gold-400" : "bg-gold-400 text-brand-950"}`}>{model.title}</p>
                  {i === 0 ? (
                    <span className="grid size-12 place-items-center rounded-2xl bg-brand-950 text-gold-400">
                      <Line name="userPlus" />
                    </span>
                  ) : (
                    <IconTile name="percent" tone="dark" size="sm" />
                  )}
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">{model.headline}</h3>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {model.audience.map((who) => (
                    <li key={who} className={`flex items-center gap-2.5 text-sm ${i === 0 ? "text-brand-950/80" : "text-white/75"}`}>
                      <span aria-hidden className={`grid size-5 shrink-0 place-items-center rounded-full ${i === 0 ? "bg-brand-950 text-gold-400" : "bg-gold-400 text-brand-950"}`}>
                        <Line name="check" strokeWidth={3} className="size-3" />
                      </span>
                      {who}
                    </li>
                  ))}
                </ul>
                <p className={`mt-6 border-t pt-5 font-display text-lg font-bold ${i === 0 ? "border-brand-950/15" : "border-white/15"}`}>{model.highlight}</p>
                <ButtonLink href={links.register} size="lg" variant={i === 0 ? "white" : "primary"} className="mt-6 self-start">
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
                <Reveal delay={i * 60} className="h-full">
                  <IconCard icon={icons[instrumentIcons[i]]} title={item.title} text={item.text} />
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
              <Reveal key={reason.title} delay={(i % 3) * 70} className={`group p-6 ${darkCard}`}>
                <Ribbons id={`partner-reason-${i}`} tone="dark" className="inset-0 h-full w-full" />
                <div className="flex items-center justify-between gap-3">
                  <IconTile name={reasonIcons[i]} tone="dark" />
                  <span aria-hidden className={`size-8 text-sm ${goldBadge}`}>{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-white">{reason.title}</h3>
                {reason.points.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {reason.points.map((point) => (
                      <li key={point} className="text-sm text-white/70">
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
