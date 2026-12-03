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
import { IconTile, Line, ScenePanel, lightCard, type IconName } from "@/components/academy/AcademyArt";
import { links } from "@/content/site";
import { ibHowTo, ibPerks, ibPortal, ibProspectus, partnerIntro, partnerLive } from "@/content/partner";

export const metadata: Metadata = {
  title: "Introducing Broker | Earn up to 46% Commission | Pipze",
  description: partnerIntro.commission,
};

// Matches ibPerks order: rebates, promo material, account managers, daily payment, portal, customer service.
const perkIcons: IconName[] = ["coins", "globe", "users", "calendar", "shield", "headset"];

// Code-drawn IB portal preview: referral rows and a rebate bar chart, no screenshot assets.
function IbPortalArt() {
  const bars = [38, 52, 46, 64, 58, 76, 88];
  return (
    <ScenePanel id="ib-portal">
      <div className="rounded-[1.4rem] bg-white p-5 text-brand-950 shadow-[0_24px_40px_-20px_rgb(20_6_40/0.8)]">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-3 font-display text-sm font-bold">
            <IconTile name="dashboard" size="sm" />
            IB Portal
          </span>
          <span className="rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold">Rebates</span>
        </div>
        <div className="mt-6 flex h-32 items-end gap-2">
          {bars.map((height, i) => (
            <span
              key={i}
              className={`flex-1 rounded-t-lg ${i === bars.length - 1 ? "bg-gold-400" : "bg-gradient-to-t from-brand-700 to-brand-500"}`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
      <div className="mt-4 space-y-2">
        {["Referral · Active", "Referral · KYC done", "Referral · Funded"].map((row, i) => (
          <div key={row} className="flex items-center justify-between rounded-2xl bg-white/[0.07] px-4 py-3 ring-1 ring-white/10">
            <span className="flex items-center gap-3">
              <span className="grid size-8 place-items-center rounded-full bg-brand-400/30 text-white">
                <Line name="users" className="size-4" />
              </span>
              <span className="h-2 w-24 rounded-full bg-white/20" />
            </span>
            <span className={`h-2 rounded-full ${i === 0 ? "w-10 bg-gold-400" : "w-8 bg-white/25"}`} />
          </div>
        ))}
      </div>
    </ScenePanel>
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
              <Reveal key={perk.label} delay={(i % 3) * 70} className={`group flex items-center gap-5 p-6 ${lightCard}`}>
                <IconTile name={perkIcons[i]} />
                <div>
                  <dt className="font-display text-2xl font-bold text-brand-700">{perk.value}</dt>
                  <dd className="mt-1 text-sm font-semibold text-muted">{perk.label}</dd>
                </div>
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
            <Reveal variant="right">
              <IbPortalArt />
            </Reveal>
          </div>
        </Section>

        <Section tone="light">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal className={`group flex flex-col p-8 ${lightCard}`}>
              <IconTile name="document" />
              <p className="mt-6 text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">Introducing Broker Prospectus</p>
              <p className="mt-4 flex-1 text-base leading-relaxed text-muted">{ibProspectus}</p>
              <ButtonLink href={partnerLive.ibProspectus} size="lg" className="mt-8 self-start">
                Download
              </ButtonLink>
            </Reveal>
            <Reveal delay={90} className={`group flex flex-col p-8 ${lightCard}`}>
              <IconTile name="userPlus" />
              <p className="mt-6 text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">How to Become an Introducing Broker</p>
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
