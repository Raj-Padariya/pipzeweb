import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { ChartToolsPanel } from "@/components/platform/ChartToolsPanel";
import { PlatformFeatureList } from "@/components/platform/PlatformFeatureList";
import { TradingViewFeatures } from "@/components/platform/TradingViewFeatures";
import { SupportGuidance } from "@/components/platform/SupportGuidance";
import { PlatformFaq } from "@/components/platform/PlatformFaq";
import { StoreBadges } from "@/components/platform/StoreBadges";
import { AppScreen, ArtPanel, FloatChip, PhoneMock, ScreenMock, TerminalScreen } from "@/components/platform/PlatformArt";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { mobileAppFeatures, mobileAppIntro, webTraderFeatures } from "@/content/platform-shared";
import { webTradeFaq } from "@/content/platform-web-trade-vp";

const heroText = "Fast, powerful and secure – this is your gateway to the markets.";

export const metadata: Metadata = {
  title: "MT5 Web Trader — Trade from Any Browser | Pipze",
  description: heroText,
};

export default function WebTradingPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Platform" }, { label: "MT5 Web Platform" }]}
          eyebrow="MT5 Web Platform"
          title={
            <>
              Web <span className="text-brand-700">Trader</span>
            </>
          }
          text={heroText}
          actions={
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={links.webTrader} size="lg">
                Web Trader
              </ButtonLink>
              <ButtonLink href="/forex-trading-platforms/demo-account" variant="outline" size="lg">
                Try Demo
              </ButtonLink>
            </div>
          }
          aside={<ChartToolsPanel />}
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <div className="flex flex-col items-start">
              <PlatformFeatureList items={webTraderFeatures} />
              <ButtonLink href={links.webTrader} size="lg" className="mt-8">
                Web Trader
              </ButtonLink>
            </div>
            <Reveal variant="right" className="mx-auto w-full max-w-xl">
              <ArtPanel id="wt-web" glyph="browser" className="p-6 sm:p-10">
                <div role="img" aria-label="Pipze Web Trader" className="relative">
                  <ScreenMock kind="laptop" title="my.pipze.com/trading">
                    <TerminalScreen symbol="EURUSD" seed={2} />
                  </ScreenMock>
                  <FloatChip glyph="lock" label="Secure login" sub="Encrypted session" className="absolute -top-3 -left-2 sm:-left-6" />
                </div>
              </ArtPanel>
            </Reveal>
          </div>
        </Section>

        <TradingViewFeatures tone="dark" />

        <Section tone="light">
          <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] p-6 text-white sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:p-14">
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">Get the most out of web trading</h2>
              <p className="mt-4 max-w-md text-white/80">
                Let us guide you through our newest addition to the FOREX.com platform suite with a series of video guides.
              </p>
            </div>
            <Reveal variant="right">
              <ScreenMock kind="browser" title="Web Trading Guide">
                <AppScreen kind="chart" wide />
              </ScreenMock>
            </Reveal>
          </div>
        </Section>

        <SupportGuidance tone="muted" />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <Reveal variant="left" className="order-last mx-auto w-full max-w-md lg:order-first">
              <ArtPanel id="wt-mobile" glyph="phone" tone="gold" className="px-8 pt-10 pb-0">
                <div role="img" aria-label="Mobile trading apps" className="relative mx-auto h-[24rem] max-w-xs overflow-hidden">
                  <PhoneMock className="absolute top-8 left-0 w-40 -rotate-6">
                    <AppScreen kind="markets" />
                  </PhoneMock>
                  <PhoneMock className="absolute top-0 right-0 w-44 rotate-3">
                    <AppScreen kind="trade" />
                  </PhoneMock>
                </div>
              </ArtPanel>
            </Reveal>
            <div className="flex flex-col items-start">
              <SectionHeading
                eyebrow={mobileAppIntro.eyebrow}
                title={
                  <>
                    Trade on the go with our <span>award-winning app</span>
                  </>
                }
              />
              <div className="mt-8 w-full">
                <PlatformFeatureList items={mobileAppFeatures} columns={2} />
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink href={links.pipproApp} size="lg">
                  Mobile trading apps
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
