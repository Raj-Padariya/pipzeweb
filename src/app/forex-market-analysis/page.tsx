import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AnalysisScene, IconTile, Line, darkCard, lightCard, type IconName } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { links } from "@/content/site";
import { marketAnalysisLive, marketArticles, marketCalculators, marketTools } from "@/content/market-analysis";

export const metadata: Metadata = {
  title: "Forex Market Analysis | Pipze Expert Insights",
  description: "Daily market articles, trading signals, calculators and tools from the Pipze market analysis team.",
};

// Matches marketCalculators order: profit, margin, pip, trading, world clock.
const calcIcons: IconName[] = ["dollar", "wallet", "target", "calculator", "clock"];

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
          aside={<AnalysisScene />}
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
                <Reveal delay={i * 70} className={`group flex h-full flex-col p-6 ${lightCard}`}>
                  <div className="flex items-center justify-between gap-3">
                    <IconTile name="news" size="sm" />
                    <time className="rounded-full bg-brand-700/10 px-3 py-1 text-xs font-bold tracking-wider text-brand-700 uppercase">{article.date}</time>
                  </div>
                  <h3 className="mt-5 font-display text-lg leading-snug font-bold text-ink">{article.title}</h3>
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
              <Reveal key={tool.key} delay={i * 80} className={`group flex flex-col p-7 ${darkCard}`}>
                <Ribbons id={`tool-${tool.key}`} tone="dark" className="inset-0 h-full w-full" />
                <Line name={tool.key} strokeWidth={1.6} className="pointer-events-none absolute -right-3 -bottom-3 -z-10 size-28 text-white/[0.06] transition duration-500 group-hover:-rotate-6 group-hover:text-gold-400/[0.12]" />
                <IconTile name={tool.key} tone="dark" />
                <h3 className="mt-6 font-display text-xl font-bold text-white">{tool.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">{tool.text}</p>
                <Link href={tool.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 transition group-hover:gap-2.5">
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
                    className={`group flex h-full flex-col p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${lightCard}`}
                  >
                    <IconTile name={calcIcons[i]} size="sm" />
                    <span className="mt-5 font-display text-lg font-bold text-ink">{calc.title}</span>
                    <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">{calc.text}</span>
                    <span aria-hidden className="mt-5 grid size-9 place-items-center rounded-full bg-gold-400 text-brand-950 transition group-hover:translate-x-1">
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
