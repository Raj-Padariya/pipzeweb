import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { AccountFinderPanel } from "@/components/inner/AccountFinderPanel";
import { AccountComparisonTable } from "@/components/inner/AccountComparisonTable";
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

const imageDir = "/images/accounts/overview";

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
          banner={`${imageDir}/banner.webp`}
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <Reveal variant="left" className="relative mx-auto w-full max-w-md">
              <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-gold-400/25 blur-3xl" />
              <Image
                src={`${imageDir}/trading-account.webp`}
                alt="Pipze trading account on mobile"
                width={918}
                height={921}
                className="h-auto w-full"
              />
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
                      className="group flex items-start gap-4 rounded-2xl border border-line bg-white p-4 transition hover:border-brand-500/30 hover:shadow-[0_20px_36px_-24px_rgb(95_37_158/0.45)] sm:p-5"
                    >
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-700 transition-transform group-hover:-rotate-6">
                        <Image src={`${imageDir}/vector.webp`} alt="" width={46} height={46} className="size-6" />
                      </span>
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
                <Reveal
                  delay={(i % 5) * 70}
                  className="band-card group h-full rounded-[24px] p-6 transition hover:-translate-y-1"
                >
                  <span className="grid size-20 place-items-center rounded-2xl bg-white transition-colors group-hover:bg-gold-300">
                    <Image
                      src={`${imageDir}/${feature.image}.webp`}
                      alt=""
                      width={56}
                      height={56}
                      className="size-14 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                    />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-ink">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{feature.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="light" id="account-comparison" className={`bg-[url(/images/accounts/overview/market-table-bg.webp)] bg-cover bg-center`}>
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
