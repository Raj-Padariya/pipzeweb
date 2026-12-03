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
import { IconTile, NewsDeskScene, darkCard, lightCard } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { links } from "@/content/site";
import { marketAnalysisLive, marketArticles, marketTools } from "@/content/market-analysis";

export const metadata: Metadata = {
  title: "Forex News and Analysis | Pipze",
  description: "Daily forex and gold market articles and analysis from the Pipze team.",
};

const otherTools = marketTools.filter((tool) => tool.key !== "news");

export default function MarketNewsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Market Analysis", href: "/forex-market-analysis" }, { label: "News and Analysis" }]}
          eyebrow="News and Analysis"
          title={
            <>
              Market news that <span>moves prices</span>
            </>
          }
          text="Stay informed about the latest news and events that influence market movements — from gold forecasts to regional trading opportunities."
          actions={
            <>
              <ButtonLink href="#daily" size="lg">
                Daily Articles
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Live Account
              </ButtonLink>
            </>
          }
          aside={<NewsDeskScene id="market-news" label="Daily Articles" headline={marketArticles[2].title} date={marketArticles[2].date} />}
        />

        <Section tone="light" id="daily" className="scroll-mt-20">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              align="left"
              eyebrow="Daily Articles"
              title={
                <>
                  Latest <span>analysis</span>
                </>
              }
            />
            <ButtonLink href={marketAnalysisLive.news} variant="outline" size="lg">
              View More
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {marketArticles.map((article, i) => (
              <li key={article.title}>
                <Reveal delay={(i % 2) * 80} className={`group flex h-full flex-col p-7 ${lightCard}`}>
                  <div className="flex items-center justify-between gap-3">
                    <IconTile name="news" size="sm" />
                    <time className="rounded-full bg-brand-700/10 px-3 py-1 text-xs font-bold tracking-wider text-brand-700 uppercase">{article.date}</time>
                  </div>
                  <h3 className="mt-5 font-display text-xl leading-snug font-bold text-ink">{article.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{article.excerpt}</p>
                  <a
                    href={marketAnalysisLive.news}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand-700 transition group-hover:gap-2.5"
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
            align="left"
            eyebrow="Upcoming Event"
            title={
              <>
                Events on the <span>radar</span>
              </>
            }
          />
          <Reveal className={`mt-10 flex flex-col items-start gap-5 p-8 sm:flex-row sm:items-center sm:justify-between ${darkCard}`}>
            <Ribbons id="upcoming-event" tone="dark" className="inset-0 h-full w-full" />
            <div className="flex items-center gap-5">
              <IconTile name="calendar" tone="dark" />
              <p className="text-base text-white/70">No upcoming event analysis is available right now. Check the economic calendar for scheduled releases.</p>
            </div>
            <ButtonLink href="/forex-market-analysis" variant="outline" size="lg">
              Market Overview
            </ButtonLink>
          </Reveal>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="Explore More Tools"
            title={
              <>
                More ways to read the <span>market</span>
              </>
            }
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {otherTools.map((tool, i) => (
              <Reveal key={tool.key} delay={i * 80} className={`group flex flex-col p-7 ${lightCard}`}>
                <IconTile name={tool.key} />
                <h3 className="mt-6 font-display text-xl font-bold text-ink">{tool.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{tool.text}</p>
                <Link href={tool.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition group-hover:gap-2.5">
                  Learn more <span aria-hidden>→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
