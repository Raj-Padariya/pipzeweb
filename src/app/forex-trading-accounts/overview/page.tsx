import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { AccountFinderPanel } from "@/components/inner/AccountFinderPanel";
import { AccountComparisonTable } from "@/components/inner/AccountComparisonTable";
import { AccountTiersArt, TierGlyph } from "@/components/inner/AccountArt";
import { Glyph } from "@/components/art/Art";
import { Ribbons } from "@/components/home5/Platforms";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import {
  accountFeatures,
  accountTiers,
  accountsHero,
  comparisonAccounts,
  comparisonIntro,
  comparisonRows,
} from "@/content/trading-accounts";

export const metadata: Metadata = {
  title: "Trading Accounts | Pipze",
  description: accountsHero.text,
};

export default function TradingAccountsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Trading Account" }, { label: "Overview" }]}
          eyebrow="Trading Account"
          title={
            <>
              Trading <span>Accounts</span>
            </>
          }
          text={accountsHero.text}
          actions={
            <>
              <ButtonLink href={links.login} size="lg">
                Trade Now
              </ButtonLink>
              <ButtonLink href={links.demo} variant="outline" size="lg">
                Open Demo Account
              </ButtonLink>
            </>
          }
          aside={<AccountFinderPanel />}
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <Reveal variant="left" className="relative mx-auto w-full max-w-md">
              <AccountTiersArt />
            </Reveal>
            <div>
              <SectionHeading
                align="left"
                eyebrow="Account Types"
                title={
                  <>
                    An account for every <span>trader</span>
                  </>
                }
              />
              <ul className="mt-8 space-y-3">
                {accountTiers.map((tier, i) => (
                  <li key={tier.name}>
                    <Reveal
                      delay={i * 70}
                      className="group flex items-start gap-4 rounded-[1.75rem] bg-white p-4 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] transition duration-300 hover:-translate-y-1 hover:ring-brand-400/70 sm:p-5"
                    >
                      <TierGlyph name={tier.name} className="size-12 rounded-2xl transition-transform group-hover:-rotate-6" />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg font-bold text-ink uppercase">{tier.name}</h3>
                          {tier.tags.map((tag) => (
                            <span key={tag} className="rounded-full bg-gold-400/20 px-2 py-0.5 text-[11px] font-bold text-brand-800">
                              {tag}
                            </span>
                          ))}
                          <span className="ml-auto text-xs font-medium text-brand-700">{tier.level}</span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{tier.text}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            eyebrow="Empowering Traders Worldwide"
            title={
              <>
                Pipze Trading Account <span>Features</span>
              </>
            }
            text="Here are the perks a Pipze trading account has to offer."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {accountFeatures.map((feature, i) => (
              <li key={feature.title}>
                <Reveal delay={(i % 5) * 70} className="h-full">
                  <article className="group relative isolate h-full overflow-hidden rounded-[1.75rem] bg-[linear-gradient(150deg,#4a1d80_0%,#3d1766_55%,#2a0f50_100%)] p-6 ring-1 ring-white/10 shadow-[0_24px_50px_-26px_rgb(61_23_102/0.8)] transition duration-300 hover:-translate-y-1 hover:ring-gold-400/40">
                    <Ribbons id={`account-feature-${i}`} tone="dark" className="inset-0 h-full w-full" />
                    <Glyph
                      name={feature.glyph}
                      strokeWidth={1.6}
                      className="pointer-events-none absolute -right-2 -bottom-2 -z-10 size-24 text-white/[0.06] transition duration-500 group-hover:-rotate-6 group-hover:text-gold-400/[0.12]"
                    />
                    <span className="grid size-12 place-items-center rounded-xl bg-[linear-gradient(135deg,#8547c2_0%,#5f259e_55%,#3d1766_100%)] text-gold-400 shadow-[0_12px_24px_-10px_rgb(20_6_40/0.7)] ring-1 ring-white/30 transition duration-300 group-hover:scale-105 group-hover:-rotate-6">
                      <Glyph name={feature.glyph} className="size-6" strokeWidth={2.2} />
                    </span>
                    <h3 className="mt-6 font-display text-base font-semibold text-white">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{feature.text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="muted" id="account-comparison">
          <SectionHeading
            eyebrow="Empowering Traders Worldwide"
            title={
              <>
                Trading Account <span>Comparison</span>
              </>
            }
            text={comparisonIntro}
          />
          <AccountComparisonTable accounts={comparisonAccounts} recommended="Pro" rows={comparisonRows} />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={links.login} size="lg">
              Trade Now
            </ButtonLink>
            <ButtonLink href="https://www.pipze.com/forex-academy" variant="outline" size="lg">
              Learn to Trade
            </ButtonLink>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
