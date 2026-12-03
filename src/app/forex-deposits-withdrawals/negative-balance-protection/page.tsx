import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { NegativeBalancePanel } from "@/components/inner/NegativeBalancePanel";
import { Chip, ScenePanel, Tile, lightCard } from "@/components/inner/FundingFeesArt";
import { Faq } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import {
  negativeBalanceBenefits,
  negativeBalanceFaqs,
  negativeBalanceGuarantee,
  negativeBalanceIntro,
  tradeAnytime,
} from "@/content/funding-negative-balance";

export const metadata: Metadata = { title: "Negative Balance Protection | Pipze", description: negativeBalanceIntro.text };

const storeBadgeClass = "rounded-xl transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700";

// Balance gauge whose needle stops at the zero floor: the dial has no negative side.
function BalanceGauge() {
  return (
    <ScenePanel id="nb-gauge" glyph="shield" className="aspect-square w-full">
      <div className="w-full max-w-xs rounded-[1.5rem] bg-white p-5 text-brand-900 shadow-[0_30px_50px_-24px_rgb(20_6_40/0.8)]">
        <svg viewBox="0 0 200 120" className="w-full">
          <path d="M20 100a80 80 0 0 1 160 0" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="16" strokeLinecap="round" />
          <path d="M20 100a80 80 0 0 1 113-73" fill="none" stroke="var(--color-brand-600)" strokeWidth="16" strokeLinecap="round" />
          <path d="M20 100h12" stroke="var(--color-gold-400)" strokeWidth="5" strokeLinecap="round" />
          <g>
            <animateTransform attributeName="transform" type="rotate" values="70 100 100;0 100 100;0 100 100;70 100 100" keyTimes="0;0.4;0.6;1" dur="5s" repeatCount="indefinite" />
            <path d="M100 100 34 100" stroke="var(--color-brand-950)" strokeWidth="5" strokeLinecap="round" />
          </g>
          <circle cx="100" cy="100" r="9" fill="var(--color-gold-400)" stroke="var(--color-brand-950)" strokeWidth="3" />
          <text x="20" y="118" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">0</text>
        </svg>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[11px] font-bold tracking-[0.16em] text-brand-700 uppercase">Balance</span>
          <span className="font-display text-2xl font-semibold">$0.00</span>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <Chip glyph="shield">Never below zero</Chip>
        <Chip glyph="refresh">Resets to zero</Chip>
      </div>
    </ScenePanel>
  );
}

// A price gap plunging through the zero floor, with the shortfall lifted back to zero.
function GapScene() {
  return (
    <ScenePanel id="nb-gap" glyph="chart" className="aspect-[1.4] w-full ring-1 ring-white/10">
      <div className="relative w-full max-w-md">
        <svg viewBox="0 0 320 190" className="w-full overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 40h320M0 80h320" stroke="white" strokeOpacity="0.1" />
          <path d="M10 50 50 62 80 44 120 70 150 58" stroke="white" strokeWidth="3" />
          <path d="M150 58 178 168" stroke="white" strokeOpacity="0.6" strokeWidth="3" strokeDasharray="5 7" />
          <path d="M150 130h170" stroke="var(--color-gold-400)" strokeWidth="3" />
          <path d="M150 130 0 130" stroke="var(--color-gold-400)" strokeOpacity="0.35" strokeWidth="3" />
          <path d="M178 168 178 136" stroke="var(--color-gold-400)" strokeWidth="3" markerEnd="url(#nb-arrow)" />
          <path d="M178 130 220 122 260 128 310 112" stroke="white" strokeWidth="3" />
          <path d="M150 130 178 168 206 130z" fill="var(--color-gold-400)" fillOpacity="0.18" />
          <defs>
            <marker id="nb-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 10 5 0 10 10z" fill="var(--color-gold-400)" />
            </marker>
          </defs>
          <text x="6" y="124" fontSize="11" fontWeight="700" fill="var(--color-gold-400)">0</text>
        </svg>
        <Chip glyph="bolt" className="absolute top-0 right-0">Price gap</Chip>
        <Chip glyph="shield" className="absolute -bottom-2 left-1/2 -translate-x-1/2">Compensated to zero</Chip>
      </div>
    </ScenePanel>
  );
}

export default function NegativeBalanceProtectionPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Funding" }, { label: "Negative Balance Protection" }]}
          eyebrow="Trading Support"
          title={
            <>
              Don&apos;t lose using Negative <span>Balance Protection</span>
            </>
          }
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open Account
              </ButtonLink>
              <ButtonLink href="#why-protection" variant="outline" size="lg">
                Why it matters
              </ButtonLink>
            </>
          }
          aside={<NegativeBalancePanel />}
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <Reveal variant="left" className="relative mx-auto w-full max-w-sm">
              <BalanceGauge />
            </Reveal>
            <div>
              <SectionHeading
                align="left"
                eyebrow="Risk management"
                title={
                  <>
                    Negative balance <span>protection</span>
                  </>
                }
                text={negativeBalanceIntro.text}
              />
              <p className="mt-8 text-sm font-bold text-ink">Download Today!</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a href={links.pipproApp} target="_blank" rel="noopener noreferrer" className={storeBadgeClass}>
                  <Image src="/images/markets/shared/google-play.png" alt="Google Play" width={378} height={112} className="h-11 w-auto" />
                </a>
                <a href={links.mt5Ios} target="_blank" rel="noopener noreferrer" className={storeBadgeClass}>
                  <Image src="/images/markets/shared/app-store.png" alt="App Store" width={378} height={112} className="h-11 w-auto" />
                </a>
              </div>
            </div>
          </div>
        </Section>

        <Section tone="muted" id="why-protection">
          <SectionHeading
            eyebrow="Empowering Traders Worldwide"
            title={
              <>
                Why Trade with Pipze Using <span>Negative Balance Protection?</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {negativeBalanceBenefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 100} className={`group p-7 transition hover:-translate-y-1 ${lightCard}`}>
                <Tile glyph={b.glyph} size="lg" className="transition group-hover:scale-105" />
                <h3 className="mt-6 font-display text-xl font-bold text-ink">{b.title}</h3>
              </Reveal>
            ))}
          </div>
          <Reveal className="mx-auto mt-10 max-w-3xl space-y-2 rounded-[1.75rem] bg-gold-400 p-6 text-center text-base leading-relaxed text-brand-950">
            {negativeBalanceGuarantee.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </Reveal>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Volatility & price gaps"
                title={
                  <>
                    Trade Anytime, <span>Anywhere</span>
                  </>
                }
              />
              <Reveal className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                {tradeAnytime.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Reveal>
              <div className="mt-8">
                <ButtonLink href={links.register} size="lg">
                  Open Account
                </ButtonLink>
              </div>
            </div>
            <Reveal variant="right" className="w-full">
              <GapScene />
            </Reveal>
          </div>
        </Section>

        <Section tone="muted" id="faq">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Frequently Asked <span>Questions</span>
              </>
            }
          />
          <Faq items={negativeBalanceFaqs} />
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
