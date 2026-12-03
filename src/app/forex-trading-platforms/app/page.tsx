import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { MarketDataProvider } from "@/components/market/MarketDataProvider";
import { AppPhoneQuotesPanel } from "@/components/platform/AppPhoneQuotesPanel";
import { JourneySteps } from "@/components/platform/JourneySteps";
import { PlatformFaq } from "@/components/platform/PlatformFaq";
import { StoreBadges } from "@/components/platform/StoreBadges";
import { AppScreen, ArtPanel, FloatChip, GlyphTile, PhoneMock, ScreenMock, type GlyphName } from "@/components/platform/PlatformArt";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { appApk, appFaq, appHero, appJourney, appModern, appPremium, appWhy } from "@/content/platform-app";

export const metadata: Metadata = {
  title: "Pipze Trading App — The Power of Pipze, Now in Your Pocket | Pipze",
  description: appHero.text,
};

const premiumGlyphs: GlyphName[] = ["chart", "shield", "bolt"];
const modernGlyphs: GlyphName[] = ["news", "card", "bell"];

export default function PipzeAppPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Platform" }, { label: "Pipze App" }]}
          eyebrow={appHero.eyebrow}
          title={
            <>
              The Power of Pipze, <span className="text-brand-700">Now in Your Pocket.</span>
            </>
          }
          text={appHero.text}
          actions={<StoreBadges />}
          aside={
            <MarketDataProvider>
              <AppPhoneQuotesPanel />
            </MarketDataProvider>
          }
        />

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="Pipze App"
            title={
              <>
                Why Trade on <span>Pipze App</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            {appWhy.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 80}
                className="flex flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]"
              >
                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-bold text-ink">
                    {item.title} <span className="text-brand-700">{item.accent}</span>
                  </h3>
                  {item.text.map((p) => (
                    <p key={p} className="mt-3 leading-relaxed text-muted">
                      {p}
                    </p>
                  ))}
                </div>
                <ArtPanel id={`app-why-${i}`} glyph={i === 0 ? "phone" : "candles"} className="mx-4 mt-auto mb-4 rounded-[1.5rem]">
                  {i === 0 ? (
                    <div className="flex h-72 justify-center overflow-hidden px-6 pt-8">
                      <PhoneMock className="w-48 sm:w-52">
                        <AppScreen kind="markets" />
                      </PhoneMock>
                    </div>
                  ) : (
                    <div className="relative p-6 sm:p-8">
                      <ScreenMock kind="browser" title="Pipze App">
                        <AppScreen kind="chart" wide />
                      </ScreenMock>
                      <FloatChip glyph="bolt" label="One-tap orders" className="absolute right-3 bottom-3" />
                    </div>
                  )}
                </ArtPanel>
              </Reveal>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-5 rounded-[1.75rem] bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] p-6 text-white sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm text-white/75">
                {appApk.size} <span aria-hidden className="mx-2 text-white/40">|</span> {appApk.downloads}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {appApk.chips.map((chip) => (
                  <li key={chip} className="rounded-full bg-white/12 px-3 py-1 text-xs font-semibold">
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
            <ButtonLink href={links.pipproApp} size="lg" className="shrink-0">
              {appApk.cta}
            </ButtonLink>
          </div>
        </Section>

        <Section tone="muted">
          <div className="flex flex-col items-center gap-6 text-center">
            <SectionHeading
              align="center"
              eyebrow="Get Started"
              title={
                <>
                  Pipze App <span>User Guide</span>
                </>
              }
            />
            <StoreBadges />
          </div>
          <JourneySteps steps={appJourney} />
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="center"
            eyebrow="Premium Features"
            title={
              <>
                Everything You Need to <span>Trade Successfully</span>
              </>
            }
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {appPremium.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 70}
                className="band-card group p-6 transition hover:-translate-y-1 sm:p-8"
              >
                <GlyphTile glyph={premiumGlyphs[i]} tone="dark" />
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="muted">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
            <div className="flex flex-col items-start">
              <SectionHeading
                eyebrow="Seamless Interface"
                title={
                  <>
                    Designed for the <span>Modern Trader</span>
                  </>
                }
              />
              <div className="mt-8 grid w-full gap-3">
                {appModern.map((item, i) => (
                  <div key={item.title} className="flex gap-4 rounded-[1.75rem] bg-white p-5 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
                    <GlyphTile glyph={modernGlyphs[i]} size="sm" />
                    <div>
                      <h3 className="font-display font-bold text-ink">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <ButtonLink href="/forex-trading-platforms/demo-account" variant="outline" size="lg" className="mt-8">
                Try Demo Account
              </ButtonLink>
            </div>
            <Reveal variant="right" className="mx-auto w-full max-w-md">
              <ArtPanel id="app-modern" glyph="bell" tone="gold" className="px-8 pt-10 pb-0">
                <div role="img" aria-label="Pipze App UI" className="relative mx-auto h-[24rem] max-w-xs overflow-hidden">
                  <PhoneMock className="absolute top-8 left-0 w-40 -rotate-6">
                    <AppScreen kind="news" />
                  </PhoneMock>
                  <PhoneMock className="absolute top-0 right-0 w-44 rotate-3">
                    <AppScreen kind="settings" />
                  </PhoneMock>
                </div>
              </ArtPanel>
            </Reveal>
          </div>
        </Section>

        <Section tone="light">
          <div className="flex flex-col items-center gap-6 rounded-[2rem] bg-surface-muted px-6 py-12 text-center ring-1 ring-brand-300/40 sm:px-12">
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              Ready to Start <span className="text-brand-700">Trading?</span>
            </h2>
            <p className="max-w-xl text-muted">Join thousands of traders who trust Pipze for their mobile trading.</p>
            <StoreBadges />
          </div>
        </Section>

        <PlatformFaq items={appFaq} />

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
