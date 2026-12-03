import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { PlatformSwitcherPanel } from "@/components/platform/PlatformSwitcherPanel";
import { PlatformFeatureList } from "@/components/platform/PlatformFeatureList";
import { PlatformFaq } from "@/components/platform/PlatformFaq";
import { StoreBadges } from "@/components/platform/StoreBadges";
import { ArtPanel, AppScreen, FloatChip, Glyph, PhoneMock, ScreenMock, TerminalScreen, darkCard } from "@/components/platform/PlatformArt";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { mobileAppFeatures, mobileAppIntro } from "@/content/platform-shared";
import { mt5Download, overviewFaq, overviewHero, overviewWebFeatures, platformShots } from "@/content/platform-overview";

export const metadata: Metadata = {
  title: "Pipze Trading Platforms: Powerful Web & Mobile Apps | Pipze",
  description: overviewHero.text,
};

const switcherActions = {
  mobile: { label: "Get the app", href: "/forex-trading-platforms/app" },
  web: { label: "Web Trader", href: links.webTrader, external: true },
  desktop: { label: "Download for PC", href: links.mt5Windows, external: true },
};

export default function PlatformOverviewPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Platform" }, { label: "Overview" }]}
          eyebrow="Trading Platforms"
          title={
            <>
              Pipze Trading Platforms: <span className="text-brand-700">Powerful Web & Mobile Apps</span>
            </>
          }
          text={overviewHero.text}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Try a Demo Account
              </ButtonLink>
            </>
          }
          aside={<PlatformSwitcherPanel shots={platformShots} actions={switcherActions} />}
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16">
            <Reveal variant="left" className="mx-auto w-full max-w-md">
              <ArtPanel id="overview-app" glyph="phone" className="px-8 pt-10 pb-0">
                <div role="img" aria-label="Pipze mobile trading app" className="relative mx-auto h-[26rem] max-w-xs overflow-hidden">
                  <PhoneMock className="absolute top-8 left-0 w-40 -rotate-6">
                    <AppScreen kind="markets" />
                  </PhoneMock>
                  <PhoneMock className="absolute top-0 right-0 w-44 rotate-3">
                    <AppScreen kind="trade" />
                  </PhoneMock>
                </div>
              </ArtPanel>
            </Reveal>
            <div>
              <SectionHeading
                eyebrow={mobileAppIntro.eyebrow}
                title={
                  <>
                    Trade on the go with our <span>award-winning app</span>
                  </>
                }
              />
              <div className="mt-8">
                <PlatformFeatureList items={mobileAppFeatures} columns={2} />
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href={links.mt5Windows} size="lg">
                  Download for PC
                </ButtonLink>
                <StoreBadges googleHref="/forex-trading-platforms/android" appleHref="/forex-trading-platforms/ios" />
              </div>
            </div>
          </div>
        </Section>

        <Section tone="muted">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Web Trader"
                title={
                  <>
                    Web trading <span>platform</span>
                  </>
                }
              />
              <div className="mt-8">
                <PlatformFeatureList items={overviewWebFeatures} columns={2} />
              </div>
              <div className="mt-8">
                <ButtonLink href={links.webTrader} size="lg">
                  Web Trader
                </ButtonLink>
              </div>
            </div>
            <Reveal variant="right" className="relative mx-auto w-full max-w-lg pb-16 sm:pb-24">
              <div role="img" aria-label="Pipze Web Trader in the browser" className="w-[88%]">
                <ScreenMock kind="browser" title="Pipze Web Trader">
                  <TerminalScreen seed={4} />
                </ScreenMock>
              </div>
              <div role="img" aria-label="Pipze trading platform on desktop" className="absolute right-0 bottom-0 w-[52%] transition-transform duration-500 hover:-translate-y-2">
                <ScreenMock kind="desktop">
                  <AppScreen kind="chart" wide />
                </ScreenMock>
              </div>
              <FloatChip glyph="globe" label="Web Trader" className="absolute top-4 -right-2 motion-safe:animate-[float_6s_ease-in-out_infinite]" />
            </Reveal>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <div className={`relative overflow-hidden p-6 sm:p-10 lg:p-12 ${darkCard}`}>
            <div className="flex flex-col gap-10">
              <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
                <SectionHeading
                  eyebrow="MetaTrader 5"
                  title={
                    <>
                      Download popular trading platform <span>MetaTrader 5 (MT5)</span> today
                    </>
                  }
                />
                <ButtonLink href={links.mt5Windows} size="lg">
                  Download App
                </ButtonLink>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {mt5Download.points.map((point, i) => (
                  <Reveal key={point} delay={i * 60} className="flex gap-4 rounded-[1.25rem] bg-white/5 p-4 ring-1 ring-white/10 sm:p-5">
                    <span aria-hidden className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
                      <Glyph name="check" className="size-3.5" strokeWidth={2.4} />
                    </span>
                    <p className="text-sm leading-relaxed text-ink sm:text-base">{point}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <PlatformFaq items={overviewFaq} />
        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
