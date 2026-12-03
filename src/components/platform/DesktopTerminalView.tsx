import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ArtPanel, AppScreen, FloatChip, Glyph, GlyphTile, MiniCandles, ScreenMock, TerminalScreen, darkCard, lightCard } from "@/components/platform/PlatformArt";
import { links } from "@/content/site";
import type { DesktopMt5Content } from "@/content/platform-desktop-mt5";

type DesktopTerminalViewProps = {
  content: DesktopMt5Content;
  heroPanel: ReactNode;
};

export function DesktopTerminalView({ content, heroPanel }: DesktopTerminalViewProps) {
  const { why, analysis, journey, downloads } = content;

  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Platform" }, { label: content.crumb }]}
          eyebrow={content.crumb}
          title={
            <>
              {content.heroTitle} <span className="text-brand-700">{content.heroAccent}</span>
            </>
          }
          text={content.heroText}
          actions={
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={why.cta.href} size="lg">
                {why.cta.label}
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Live Account
              </ButtonLink>
            </div>
          }
          aside={heroPanel}
        />

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
            <Reveal variant="left" className="mx-auto w-full max-w-lg">
              <ArtPanel id={`desktop-why-${content.os}`} glyph="desktop" className="p-6 sm:p-10">
                <div role="img" aria-label={why.title} className="relative pt-4 pb-8">
                  <ScreenMock kind="desktop" title="Pipze Trading Terminal">
                    <TerminalScreen seed={content.os === "mac" ? 12 : 9} />
                  </ScreenMock>
                  <FloatChip glyph="bolt" label="MetaTrader 5" sub="Pipze" className="absolute -top-1 -left-2 motion-safe:animate-[float_6s_ease-in-out_infinite]" />
                  <FloatChip glyph="shield" label="PipzeMarket-Server" className="absolute right-0 bottom-0 motion-safe:animate-[float_7s_ease-in-out_infinite]" />
                </div>
              </ArtPanel>
            </Reveal>
            <div className="flex flex-col items-start">
              <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">{why.title}</h2>
              {why.intro.map((p) => (
                <p key={p} className="mt-4 text-muted">
                  {p}
                </p>
              ))}
              <ul className="mt-6 grid w-full gap-3 sm:grid-cols-2">
                {why.points.map((point) => (
                  <li key={point.text} className={`flex gap-3 p-4 ${lightCard}`}>
                    <span aria-hidden className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
                      <Glyph name="check" className="size-3.5" strokeWidth={2.4} />
                    </span>
                    <p className="text-sm leading-relaxed text-muted">
                      {point.title && <strong className="block font-display font-bold text-ink">{point.title}</strong>}
                      {point.text}
                    </p>
                  </li>
                ))}
              </ul>
              <ButtonLink href={why.cta.href} size="lg" className="mt-8">
                {why.cta.label}
              </ButtonLink>
            </div>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            eyebrow="Technical analysis"
            title={
              <>
                Discover next-level <span>technical analysis</span>
              </>
            }
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {analysis.map((card, i) => (
              <Reveal key={card.title} delay={i * 70} className={`group flex flex-col p-5 hover:-translate-y-1 ${darkCard}`}>
                <div role="img" aria-label={card.title} className="relative grid h-36 place-items-center overflow-hidden rounded-[1.25rem] bg-white/5 ring-1 ring-white/10">
                  <MiniCandles count={14} seed={i + 3} tone="dark" className="absolute inset-x-3 bottom-3 h-16 w-[calc(100%-1.5rem)] opacity-40" />
                  <GlyphTile glyph={card.glyph} tone="dark" size="lg" className="relative transition duration-500 group-hover:scale-105" />
                </div>
                <h3 className="mt-5 font-display text-base font-bold text-ink">{card.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{card.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="light">
          <ArtPanel id={`desktop-journey-${content.os}`} glyph="rocket">
            <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:p-14">
              <div className="flex flex-col items-start">
                <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">{journey.title}</h2>
                <p className="mt-4 text-muted">{journey.text}</p>
                <ButtonLink href={links.register} size="lg" className="mt-8">
                  Open Live Account
                </ButtonLink>
              </div>
              <Reveal variant="right">
                <div role="img" aria-label={journey.title}>
                  <ScreenMock kind="laptop" title="Pipze Trading Terminal">
                    <AppScreen kind="chart" wide />
                  </ScreenMock>
                </div>
              </Reveal>
            </div>
          </ArtPanel>
        </Section>

        <Section tone="light" className="pt-2!">
          <h2 className="text-center font-display text-2xl font-bold text-ink sm:text-3xl">Download Pipze Trading Terminal Trading Platform</h2>
          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {downloads.map((d) => (
              <a
                key={d.label}
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex min-h-28 flex-col items-center justify-center gap-3 p-4 transition hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${lightCard}`}
              >
                <GlyphTile os={d.os} size="md" className="transition group-hover:scale-105" />
                <span className="font-display text-sm font-bold text-ink">{d.label}</span>
              </a>
            ))}
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
