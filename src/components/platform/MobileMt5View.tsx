import Image from "next/image";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { JourneySteps } from "@/components/platform/JourneySteps";
import { StoreBadges } from "@/components/platform/StoreBadges";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { mobileGuideIntro, mobileWhy, type MobileMt5Content } from "@/content/platform-mobile-mt5";

type MobileMt5ViewProps = {
  content: MobileMt5Content;
  heroPanel: ReactNode;
};

export function MobileMt5View({ content, heroPanel }: MobileMt5ViewProps) {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Platform" }, { label: content.crumb }]}
          eyebrow="Pipze MT5 App"
          title={
            <>
              {content.title} <span className="text-brand-700">{content.accent}</span>
            </>
          }
          text={content.heroText}
          actions={
            <div className="flex flex-wrap items-center gap-3">
              <StoreBadges googleHref={links.mt5Android} />
              <ButtonLink href={links.mt5Apk} variant="outline">
                Download MT5 APK
              </ButtonLink>
            </div>
          }
          aside={heroPanel}
        />

        <Section tone="light">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <SectionHeading eyebrow={content.aboutEyebrow} title={<span>{content.aboutTitle}</span>} />
            <div className="grid gap-4 text-lg leading-relaxed text-muted">
              {content.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </Section>

        <Section tone="muted">
          <div className="grid items-center gap-10 overflow-hidden rounded-[32px] bg-brand-700 p-6 text-white sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:p-14">
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">{mobileGuideIntro.title}</h2>
              <p className="mt-4 max-w-md text-white/80">{mobileGuideIntro.text}</p>
            </div>
            <Reveal variant="right">
              <Image
                src={content.guideImage}
                alt="Web Trading Guide"
                width={600}
                height={376}
                className="h-auto w-full rounded-2xl ring-1 ring-white/15"
              />
            </Reveal>
          </div>
        </Section>

        {content.master && (
          <Section tone="light">
            <div className="mx-auto max-w-3xl text-center">
              <SectionHeading
                align="center"
                eyebrow="MetaTrader 5 on iPhone"
                title={
                  <>
                    Master the Markets with <span>One Powerful App</span>
                  </>
                }
              />
              <div className="mt-6 grid gap-4 text-muted">
                {content.master.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </Section>
        )}

        <Section tone="dark" glow="top">
          <SectionHeading
            align="center"
            eyebrow="Empowering Traders Worldwide"
            title={
              <>
                Why Trade on <span>Pipze APP</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <Reveal className="band-card flex flex-col overflow-hidden rounded-[32px] lg:row-span-2">
              <div className="p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold text-ink">{mobileWhy[0].title}</h3>
                {mobileWhy[0].text.map((p) => (
                  <p key={p} className="mt-3 leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-auto px-6 pb-6 sm:px-8 sm:pb-8">
                <Image
                  src={content.instrument.src}
                  alt="Trading App Screenshot"
                  width={content.instrument.width}
                  height={content.instrument.height}
                  className="mx-auto h-auto w-full max-w-md"
                />
              </div>
            </Reveal>
            {mobileWhy.slice(1).map((item, i) => (
              <Reveal key={item.title} delay={(i + 1) * 80} className="band-card rounded-[32px] p-6 sm:p-8">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-700 font-display text-sm font-bold text-white">{`0${i + 2}`}</span>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">{item.title}</h3>
                {item.text.map((p) => (
                  <p key={p} className="mt-3 text-sm leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone={content.master ? "light" : "muted"}>
          <div className="flex flex-col items-center gap-6 text-center">
            <SectionHeading
              align="center"
              eyebrow="MT5 walkthrough"
              title={
                <>
                  Pipze App <span>User Guide</span>
                </>
              }
            />
            <StoreBadges googleHref={content.os === "android" ? links.pipzeAiApp : links.mt5Android} />
          </div>
          <JourneySteps steps={content.guide} />
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
