import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { WebTradeBrowserPanel } from "@/components/platform/WebTradeBrowserPanel";
import { JourneySteps } from "@/components/platform/JourneySteps";
import { PlatformFeatureList } from "@/components/platform/PlatformFeatureList";
import { TradingViewFeatures } from "@/components/platform/TradingViewFeatures";
import { SupportGuidance } from "@/components/platform/SupportGuidance";
import { PlatformFaq } from "@/components/platform/PlatformFaq";
import { StoreBadges } from "@/components/platform/StoreBadges";
import { AppScreen, ArtPanel, FloatChip, GlyphTile, PhoneMock, ScreenMock, TerminalScreen } from "@/components/platform/PlatformArt";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { webTradeApp, webTradeFaq, webTradeHero, webTradeJourney, webTradePlatform, webTradeWhy } from "@/content/platform-web-trade-vp";

export const metadata: Metadata = {
  title: "Pipze Web Trading: Access Markets Instantly | Pipze",
  description: webTradeHero.text,
};

export default function WebTradeVpPage() {
  const [unified, ...rest] = webTradeWhy;

  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Platform" }, { label: "Pipze Web Trade" }]}
          eyebrow={webTradeHero.eyebrow}
          title={
            <>
              Pipze Web Trading: <span className="text-brand-700">Access Markets Instantly</span>
            </>
          }
          text={webTradeHero.text}
          actions={
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={links.clientTrading} size="lg">
                Start Trading Now
              </ButtonLink>
              <ButtonLink href="/forex-trading-platforms/demo-account" variant="outline" size="lg">
                Try Demo
              </ButtonLink>
            </div>
          }
          aside={
            <MarketDataProvider>
              <WebTradeBrowserPanel url={links.clientTrading} />
            </MarketDataProvider>
          }
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Web Trader"
                title={
                  <>
                    Pipze Web <span>Trading Platform</span>
                  </>
                }
                text={webTradePlatform.text}
              />
              <div className="mt-8">
                <PlatformFeatureList items={webTradePlatform.features} />
              </div>
            </div>
            <Reveal variant="right" className="mx-auto w-full max-w-xl">
              <ArtPanel id="wtvp-platform" glyph="browser" className="p-6 sm:p-10">
                <div role="img" aria-label="Pipze Web Trader in a browser" className="relative">
                  <ScreenMock kind="laptop" title="my.pipze.com/trading">
                    <TerminalScreen symbol="XAUUSD" seed={6} />
                  </ScreenMock>
                  <FloatChip glyph="globe" label="No downloads" sub="Any modern browser" className="absolute -top-3 -left-2 sm:-left-6" />
                </div>
              </ArtPanel>
            </Reveal>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <div className="flex flex-col items-center gap-6 text-center">
            <SectionHeading
              align="center"
              eyebrow="Why Web Trading"
              title={
                <>
                  Why Trade With <span>Pipze Web Trading?</span>
                </>
              }
            />
            <ButtonLink href={links.clientTrading}>Trade Now</ButtonLink>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <Reveal className="band-card flex flex-col overflow-hidden lg:row-span-2">
              <div className="p-6 sm:p-8">
                <GlyphTile glyph={unified.glyph} tone="dark" />
                <h3 className="mt-5 font-display text-2xl font-bold text-ink">{unified.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{unified.text}</p>
              </div>
              <div className="mt-auto flex items-end justify-center gap-4 px-6 pb-6 sm:px-8 sm:pb-8">
                <ScreenMock kind="browser" title="Web Trader" className="w-full max-w-sm">
                  <AppScreen kind="positions" wide />
                </ScreenMock>
                <PhoneMock className="hidden w-28 shrink-0 sm:block">
                  <AppScreen kind="positions" />
                </PhoneMock>
              </div>
            </Reveal>
            {rest.map((item, i) => (
              <Reveal
                key={item.title}
                delay={(i + 1) * 80}
                className="band-card grid items-center gap-6 overflow-hidden p-6 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:p-8"
              >
                <div>
                  <GlyphTile glyph={item.glyph} tone="dark" size="sm" />
                  <h3 className="mt-4 font-display text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
                <ScreenMock kind="browser" title={item.title}>
                  <AppScreen kind={item.glyph === "candles" ? "chart" : "quotes"} wide />
                </ScreenMock>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="Get Started"
            title={
              <>
                Pipze Web <span>User Guide</span>
              </>
            }
          />
          <JourneySteps steps={webTradeJourney} device="laptop" />
        </Section>

        <TradingViewFeatures tone="muted" />

        <SupportGuidance tone="light" />

        <Section tone="muted">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <Reveal variant="left" className="order-last mx-auto w-full max-w-md lg:order-first">
              <ArtPanel id="wtvp-app" glyph="phone" tone="gold" className="px-8 pt-10 pb-0">
                <div role="img" aria-label="Pipze mobile trading app" className="relative mx-auto h-[24rem] max-w-xs overflow-hidden">
                  <PhoneMock className="absolute top-8 left-0 w-40 -rotate-6">
                    <AppScreen kind="quotes" />
                  </PhoneMock>
                  <PhoneMock className="absolute top-0 right-0 w-44 rotate-3">
                    <AppScreen kind="trade" />
                  </PhoneMock>
                </div>
              </ArtPanel>
            </Reveal>
            <div className="flex flex-col items-start">
              <SectionHeading
                eyebrow={webTradeApp.eyebrow}
                title={
                  <>
                    Trade on the Go with Our <span>Award-Winning App</span>
                  </>
                }
              />
              <div className="mt-8 w-full">
                <PlatformFeatureList items={webTradeApp.features} />
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink href={links.pipproApp} size="lg">
                  Download App
                </ButtonLink>
                <StoreBadges />
              </div>
            </div>
          </div>
        </Section>

        <PlatformFaq items={webTradeFaq} />

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
