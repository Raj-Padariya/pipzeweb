import type { Metadata } from "next";
import Image from "next/image";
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

const img = (file: string) => `/images/platform/web-trading/${file}`;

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
            <Reveal variant="right" className="relative mx-auto w-full max-w-xl">
              <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-brand-700/10 blur-2xl" />
              <Image src={img("pipze-website-image.webp")} alt="Pipze Web Trader" width={1092} height={906} className="h-auto w-full" />
            </Reveal>
          </div>
        </Section>

        <TradingViewFeatures tone="dark" />

        <Section tone="light">
          <div className="grid items-center gap-10 overflow-hidden rounded-[32px] bg-brand-700 p-6 text-white sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:p-14">
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">Get the most out of web trading</h2>
              <p className="mt-4 max-w-md text-white/80">
                Let us guide you through our newest addition to the FOREX.com platform suite with a series of video guides.
              </p>
            </div>
            <Reveal variant="right">
              <Image src={img("platforms-android.webp")} alt="Web Trading Guide" width={600} height={376} className="h-auto w-full rounded-2xl ring-1 ring-white/15" />
            </Reveal>
          </div>
        </Section>

        <SupportGuidance tone="muted" />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <Reveal variant="left" className="relative order-last mx-auto w-full max-w-md lg:order-first">
              <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-gold-400/20 blur-2xl" />
              <Image src={img("other.png")} alt="Mobile trading apps" width={678} height={694} className="h-auto w-full" />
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
