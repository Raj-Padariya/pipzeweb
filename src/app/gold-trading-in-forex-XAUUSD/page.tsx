import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { GoldSpotPanel } from "@/components/inner/GoldSpotPanel";
import { GoldPipTable } from "@/components/inner/GoldPipTable";
import { ForexLiveTable } from "@/components/inner/ForexLiveTable";
import { MarketArt } from "@/components/home5/MarketArt";
import { Glyph } from "@/components/art/Art";
import { AppScreen, ArtPanel, PhoneMock } from "@/components/platform/PlatformArt";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { goldCta, goldDrivers, goldHero, goldIntro, goldPipsText, goldRatesNote, goldSteps } from "@/content/gold-trading";

export const metadata: Metadata = {
  title: "Gold Trading in Forex: XAU/USD Explained | Pipze",
  description: goldHero.text,
};

export default function GoldTradingPage() {
  return (
    <>
      <Header />
      <MarketDataProvider>
        <main className="flex-1">
          <PageHero
            crumbs={[{ label: "Home", href: "/" }, { label: "Markets" }, { label: "Gold Trading" }]}
            eyebrow="XAU/USD"
            title={
              <>
                Gold Trading in Forex: <span>XAU/USD Explained</span>
              </>
            }
            text={goldHero.text}
            actions={
              <>
                <ButtonLink href={links.register} size="lg">
                  Open Live Account
                </ButtonLink>
                <ButtonLink href={links.demo} variant="outline" size="lg">
                  Try Demo Account
                </ButtonLink>
              </>
            }
            aside={<GoldSpotPanel />}
          />

          <Section tone="light">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Gold Basics"
                  title={
                    <>
                      What Is <span>XAU/USD?</span>
                    </>
                  }
                />
                <Reveal className="mt-6 space-y-5 text-base leading-relaxed text-muted">
                  {goldIntro.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </Reveal>
              </div>
              <Reveal variant="right" className="relative mx-auto w-full max-w-sm">
                <ArtPanel id="gold-xau" glyph="coins" className="px-4 pt-6 pb-20">
                  <MarketArt market="metals" className="h-auto w-full transition-transform duration-700 hover:rotate-3" />
                </ArtPanel>
                <p className="absolute right-0 bottom-6 left-0 mx-auto w-fit rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-brand-300/40 shadow-lg">
                  XAU = <span className="text-gold-500">Aurum</span> · USD = U.S. Dollar
                </p>
              </Reveal>
            </div>
          </Section>

          <Section tone="muted">
            <SectionHeading
              eyebrow="Live Prices"
              title={
                <>
                  Live Gold (Metals) <span>Market Rates</span>
                </>
              }
            />
            <Reveal className="mt-12">
              <ForexLiveTable category="metals" title="Metals" maxRows={6} />
            </Reveal>
            <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted">{goldRatesNote}</p>
          </Section>

          <Section tone="light">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
              <SectionHeading
                eyebrow="Pip Value"
                title={
                  <>
                    Pips in XAU/USD: <span>How Gold Pips Work</span>
                  </>
                }
                text={goldPipsText}
              />
              <Reveal variant="right">
                <GoldPipTable />
              </Reveal>
            </div>
          </Section>

          <Section tone="dark" glow="top">
            <SectionHeading
              eyebrow="Getting Started"
              title={
                <>
                  How to Trade Gold in Forex: <span>Key Steps</span>
                </>
              }
            />
            <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {goldSteps.map((step, i) => (
                <li key={step.title}>
                  <Reveal
                    delay={i * 80}
                    className="band-card group relative h-full overflow-hidden p-6 transition hover:-translate-y-1"
                  >
                    <span aria-hidden className="absolute -top-4 -right-2 font-display text-8xl font-bold text-gold-400/15 transition group-hover:text-gold-400/30">
                      {i + 1}
                    </span>
                    <span className="relative grid size-10 place-items-center rounded-full bg-gold-400 font-display text-lg font-bold text-brand-950">{i + 1}</span>
                    <h3 className="relative mt-5 text-lg font-semibold text-ink">{step.title}</h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Section>

          <Section tone="light">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Market Drivers"
                  title={
                    <>
                      What Drives the <span>Price of Gold?</span>
                    </>
                  }
                />
                <ol className="mt-10 space-y-3">
                  {goldDrivers.map((driver, i) => (
                    <li key={driver.title}>
                      <Reveal
                        delay={i * 60}
                        className="flex items-start gap-4 rounded-[1.25rem] bg-white p-4 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] transition hover:translate-x-1"
                      >
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold-400 font-display text-xs font-bold text-brand-950 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                        <p className="text-sm leading-relaxed text-muted">
                          <span className="font-semibold text-ink">{driver.title}:</span> {driver.text}
                        </p>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
              <Reveal variant="right" className="mx-auto w-full max-w-md">
                <ArtPanel id="gold-app" glyph="candles" className="px-10 pt-10">
                  <div role="img" aria-label="Pipze app showing gold trading" className="mx-auto w-56 translate-y-6">
                    <PhoneMock>
                      <AppScreen kind="trade" />
                    </PhoneMock>
                  </div>
                </ArtPanel>
              </Reveal>
            </div>
          </Section>

          <Section tone="light" className="pt-0!">
            <Reveal className="relative isolate flex flex-col items-start gap-6 overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] p-8 ring-1 ring-white/10 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <Glyph name="gold" strokeWidth={1.2} className="absolute -right-6 -bottom-10 -z-10 size-48 rotate-12 text-gold-400/30" />
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                  Start Trading <span className="text-gold-400">Gold Today</span>
                </h2>
                <p className="mt-3 text-white/80">{goldCta.text}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={links.register} size="lg">
                  Open Live Account
                </ButtonLink>
                <ButtonLink href={links.demo} variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10">
                  Try Demo Account
                </ButtonLink>
              </div>
            </Reveal>
          </Section>

          <StartTrading />
        </main>
      </MarketDataProvider>
      <Footer />
    </>
  );
}
