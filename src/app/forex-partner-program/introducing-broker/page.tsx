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
import { ibHowTo, ibPerks, ibPortal, ibProspectus, partnerIntro, partnerLive } from "@/content/partner";

export const metadata: Metadata = {
  title: "Introducing Broker | Earn up to 46% Commission | Pipze",
  description: partnerIntro.commission,
};

// Code-drawn IB portal preview: referral rows and a rebate bar chart, no screenshot assets.
function IbPortalArt() {
  const bars = [38, 52, 46, 64, 58, 76, 88];
  return (
    <div aria-hidden className="rounded-[28px] border border-line bg-white p-6 shadow-xl shadow-brand-950/10">
      <div className="flex items-center justify-between">
        <span className="font-display text-sm font-bold text-ink">IB Portal</span>
        <span className="rounded-full bg-gold-300 px-3 py-1 text-[11px] font-bold text-brand-950">Rebates</span>
      </div>
      <div className="mt-6 flex h-32 items-end gap-2">
        {bars.map((height, i) => (
          <span key={i} className="flex-1 rounded-t-lg bg-gradient-to-t from-brand-700 to-brand-500" style={{ height: `${height}%` }} />
        ))}
      </div>
      <div className="mt-6 space-y-2">
        {["Referral · Active", "Referral · KYC done", "Referral · Funded"].map((row, i) => (
          <div key={row} className="flex items-center justify-between rounded-xl bg-surface-muted px-4 py-3">
            <span className="flex items-center gap-3">
              <span className="size-7 rounded-full bg-brand-700/15" />
              <span className="h-2 w-24 rounded-full bg-ink/15" />
            </span>
            <span className={`h-2 rounded-full ${i === 0 ? "w-10 bg-gold-400" : "w-8 bg-brand-700/30"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function IntroducingBrokerPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Partner Program", href: "/forex-partner-program/pipze-overview" }, { label: "Introducing Broker" }]}
          eyebrow="Pipze Introducing Broker"
          title={
            <>
              Earn up to 46% as a <span>Pipze IB</span>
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
            eyebrow="Full-Funnel Affiliate Marketing Support"
            title={
              <>
                We help you grow your <span>campaigns</span>
              </>
            }
            text="At Pipze, we don't just give you tools — we help you use them strategically to grow your campaigns."
          />
          <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ibPerks.map((perk, i) => (
              <Reveal key={perk.label} delay={(i % 3) * 70} className="rounded-[24px] border border-line bg-white p-6">
                <dt className="font-display text-2xl font-bold text-brand-700">{perk.value}</dt>
                <dd className="mt-1.5 text-sm font-semibold text-ink">{perk.label}</dd>
              </Reveal>
            ))}
          </dl>
        </Section>

        <PartnerStatsBand />

        <PartnerIncomeSection />

        <Section tone="dark" glow="top">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <SectionHeading
              align="left"
              eyebrow="Transparency"
              title={
                <>
                  Next-Gen <span>IB Portal</span>
                </>
              }
              text={ibPortal.text}
            />
            <Reveal variant="right" className="theme-light">
              <IbPortalArt />
            </Reveal>
          </div>
        </Section>

        <Section tone="light">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal className="flex flex-col rounded-[28px] border border-line bg-white p-8">
              <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">Introducing Broker Prospectus</p>
              <p className="mt-4 flex-1 text-base leading-relaxed text-muted">{ibProspectus}</p>
              <ButtonLink href={partnerLive.ibProspectus} size="lg" className="mt-8 self-start">
                Download
              </ButtonLink>
            </Reveal>
            <Reveal delay={90} className="flex flex-col rounded-[28px] border border-line bg-white p-8">
              <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">How to Become an Introducing Broker</p>
              <p className="mt-4 flex-1 text-base leading-relaxed text-muted">{ibHowTo}</p>
              <ButtonLink href={links.register} variant="outline" size="lg" className="mt-8 self-start">
                Become an IB
              </ButtonLink>
            </Reveal>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
