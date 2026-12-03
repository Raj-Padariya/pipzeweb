import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { DemoBalanceSimulator } from "@/components/platform/DemoBalanceSimulator";
import { PlatformFaq } from "@/components/platform/PlatformFaq";
import { AppScreen, ArtPanel, FloatChip, GlyphTile, PhoneMock, ScreenMock, TerminalScreen } from "@/components/platform/PlatformArt";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { demoFaq, demoHero, demoInstruments, demoWhatIs, demoWhy } from "@/content/platform-demo-account";

export const metadata: Metadata = {
  title: "Demo Account — Practise with $100,000 Virtual Funds | Pipze",
  description: demoHero.text,
};

export default function DemoAccountPlatformPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Platform" }, { label: "Demo Account" }]}
          eyebrow="Risk-free practice"
          title={
            <>
              Demo <span className="text-brand-700">Account</span>
            </>
          }
          text={demoHero.text}
          actions={
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={links.register} size="lg">
                Trade Now
              </ButtonLink>
              <ButtonLink href="/forex-trading-platforms/overview" variant="outline" size="lg">
                Explore Platforms
              </ButtonLink>
            </div>
          }
          aside={
            <MarketDataProvider>
              <DemoBalanceSimulator />
            </MarketDataProvider>
          }
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <Reveal variant="left" className="mx-auto w-full max-w-lg">
              <ArtPanel id="demo-what" glyph="coins" className="px-8 pt-10 pb-8">
                <div role="img" aria-label="Pipze demo account with virtual funds" className="relative mx-auto max-w-xs">
                  <PhoneMock className="mx-auto w-48">
                    <div className="mx-3 mt-3 rounded-xl bg-brand-700 p-3 text-white">
                      <span className="text-[9px] font-semibold text-white/70">Demo balance</span>
                      <p className="font-display text-lg font-bold">$100,000.00</p>
                      <span className="mt-1 inline-block rounded-full bg-gold-400 px-1.5 text-[8px] font-bold text-brand-950">Virtual funds</span>
                    </div>
                    <AppScreen kind="trade" />
                  </PhoneMock>
                  <FloatChip glyph="shield" label="Risk-free" sub="Practice only" className="absolute top-16 -left-6" />
                  <FloatChip glyph="chart" label="Test strategies" className="absolute bottom-16 -right-6" />
                </div>
              </ArtPanel>
            </Reveal>
            <div className="flex flex-col items-start">
              <SectionHeading
                eyebrow="Demo trading"
                title={
                  <>
                    What is <span>Demo Trading?</span>
                  </>
                }
              />
              <div className="mt-6 space-y-4 text-muted">
                {demoWhatIs.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <ButtonLink href={links.register} size="lg" className="mt-8">
                Trade Now
              </ButtonLink>
            </div>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            eyebrow="Why demo"
            title={
              <>
                Why Trade <span>Demo?</span>
              </>
            }
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
            <Reveal variant="left" className="lg:sticky lg:top-28">
              <ArtPanel id="demo-why" glyph="rocket" tone="gold" className="p-6 sm:p-10">
                <div role="img" aria-label="Practise trading on the Pipze terminal" className="relative">
                  <ScreenMock kind="desktop" title="Pipze MT5 · Demo">
                    <TerminalScreen symbol="EURUSD" seed={9} />
                  </ScreenMock>
                  <FloatChip glyph="gear" label="Robots & EAs" sub="Zero financial risk" className="absolute -top-3 right-2" />
                </div>
              </ArtPanel>
            </Reveal>
            <div className="grid gap-4">
              {demoWhy.points.map((point, i) => (
                <Reveal key={point.title} delay={i * 80} className="band-card p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gold-400 font-display text-sm font-bold text-brand-950">{i + 1}</span>
                    <h3 className="font-display text-lg font-bold text-ink">{point.title}</h3>
                  </div>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted">
                    {point.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        <Section tone="light">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              Demo Trade With <span className="text-brand-700">These Instruments</span>
            </h2>
            <p className="mt-4 text-muted">{demoInstruments.text}</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {demoInstruments.items.map((item, i) => (
              <Reveal
                key={item.label}
                delay={i * 60}
                className="group flex flex-col items-center gap-3 rounded-[1.75rem] bg-white p-5 text-center ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] transition hover:-translate-y-1 hover:ring-brand-400/70"
              >
                <GlyphTile glyph={item.glyph} size="lg" className="transition group-hover:-rotate-6" />
                <span className="font-display text-sm font-bold text-ink">{item.label}</span>
              </Reveal>
            ))}
          </div>
        </Section>

        <PlatformFaq items={demoFaq} />

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
