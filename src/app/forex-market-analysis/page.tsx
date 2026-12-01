import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { marketAnalysisLive, marketArticles, marketCalculators, marketTools, type MarketTool } from "@/content/market-analysis";

export const metadata: Metadata = {
  title: "Forex Market Analysis | Pipze Expert Insights",
  description: "Daily market articles, trading signals, calculators and tools from the Pipze market analysis team.",
};

const toolIcons: Record<MarketTool["key"], ReactNode> = {
  news: (
    <>
      <path d="M5 5h11v14H6.5A1.5 1.5 0 0 1 5 17.5V5Z" />
      <path d="M16 9h3v8.5a1.5 1.5 0 0 1-3 0V9ZM8 9h5M8 12h5M8 15h3" />
    </>
  ),
  vps: (
    <>
      <rect x="4" y="4.5" width="16" height="6" rx="1.5" />
      <rect x="4" y="13.5" width="16" height="6" rx="1.5" />
      <path d="M7.5 7.5h.01M7.5 16.5h.01M11 7.5h5M11 16.5h5" />
    </>
  ),
  signals: (
    <>
      <path d="M4 17 9 11.5l3.5 3L20 7" />
      <path d="M15 7h5v5" />
    </>
  ),
};

export default function MarketAnalysisOverviewPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Market Analysis" }]}
          eyebrow="Market News & Analysis"
          title={
            <>
              Expert insights at your <span>fingertips</span>
            </>
          }
          text="Daily articles, trading signals and calculators to help you read the market and plan every trade."
          actions={
            <>
              <ButtonLink href="#articles" size="lg">
                Latest Analysis
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Live Account
              </ButtonLink>
            </>
          }
        />

        <Section tone="light" id="articles" className="scroll-mt-20">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              align="left"
              eyebrow="Daily Articles"
              title={
                <>
                  Latest market <span>analysis</span>
                </>
              }
            />
            <ButtonLink href={marketAnalysisLive.news} variant="outline" size="lg">
              View More
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {marketArticles.map((article, i) => (
              <li key={article.title}>
                <Reveal delay={i * 70} className="group flex h-full flex-col rounded-[24px] border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-brand-700/30">
                  <time className="text-xs font-semibold tracking-wider text-brand-700 uppercase">{article.date}</time>
                  <h3 className="mt-3 font-display text-lg leading-snug font-bold text-ink">{article.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{article.excerpt}</p>
                  <a
                    href={marketAnalysisLive.overview}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition group-hover:gap-2.5"
                  >
                    Read more <span aria-hidden>→</span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="center"
            eyebrow="Explore More Tools"
            title={
              <>
                Tools that keep you <span>ahead</span>
              </>
            }
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {marketTools.map((tool, i) => (
              <Reveal key={tool.key} delay={i * 80} className="band-card group flex flex-col rounded-[28px] p-7 transition hover:-translate-y-1">
                <span className="grid size-14 place-items-center rounded-2xl bg-white text-brand-700 transition group-hover:bg-gold-300">
                  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="size-7">
                    {toolIcons[tool.key]}
                  </svg>
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-ink">{tool.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{tool.text}</p>
                <Link href={tool.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition group-hover:gap-2.5">
                  Learn more <span aria-hidden>→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="Calculators & Clock"
            title={
              <>
                Plan every trade with <span>numbers</span>
              </>
            }
          />
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {marketCalculators.map((calc, i) => (
              <li key={calc.title}>
                <Reveal delay={i * 50} className="h-full">
                  <Link
                    href={calc.href}
                    className="group flex h-full flex-col rounded-[24px] border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-brand-700/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
                  >
                    <span className="font-display text-lg font-bold text-ink">{calc.title}</span>
                    <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">{calc.text}</span>
                    <span aria-hidden className="mt-5 text-sm font-semibold text-brand-700 transition group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
