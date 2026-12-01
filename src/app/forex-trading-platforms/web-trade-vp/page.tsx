import type { Metadata } from "next";
import Image from "next/image";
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
              <WebTradeBrowserPanel url={links.clientTrading} image={webTradeHero.image} />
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
            <Reveal variant="right" className="relative mx-auto w-full max-w-xl">
              <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-brand-700/10 blur-2xl" />
              <Image
                src={webTradePlatform.image.src}
                alt={webTradePlatform.image.alt}
                width={webTradePlatform.image.width}
                height={webTradePlatform.image.height}
                className="h-auto w-full"
              />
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
            <Reveal className="band-card flex flex-col overflow-hidden rounded-[32px] lg:row-span-2">
              <div className="p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold text-ink">{unified.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{unified.text}</p>
              </div>
              <div className="mt-auto px-6 pb-6 sm:px-8 sm:pb-8">
                <Image src={unified.image.src} alt={unified.image.alt} width={unified.image.width} height={unified.image.height} className="h-auto w-full" />
              </div>
            </Reveal>
            {rest.map((item, i) => (
              <Reveal
                key={item.title}
                delay={(i + 1) * 80}
                className="band-card grid items-center gap-6 overflow-hidden rounded-[32px] p-6 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:p-8"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
                <Image src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} className="h-auto w-full" />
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
            <Reveal variant="left" className="relative order-last mx-auto w-full max-w-md lg:order-first">
              <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-gold-400/20 blur-2xl" />
              <Image src={webTradeApp.image.src} alt={webTradeApp.image.alt} width={webTradeApp.image.width} height={webTradeApp.image.height} className="h-auto w-full" />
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
