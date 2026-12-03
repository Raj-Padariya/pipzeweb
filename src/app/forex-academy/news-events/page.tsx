import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { IconTile, NewsDeskScene, darkCard, goldBadge, lightCard } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { links } from "@/content/site";
import { academyArticles, academyLive } from "@/content/academy";

export const metadata: Metadata = {
  title: "Forex News & Events | Pipze Updates",
  description: "Daily and weekly trading articles, guides and market updates from Pipze.",
};

export default function NewsEventsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Academy", href: "/forex-academy" }, { label: "News & Blog" }]}
          eyebrow="News & Event"
          title={
            <>
              Stay ahead with <span>market insights</span>
            </>
          }
          text="Trading guides, beginner explainers and market updates from the Pipze team."
          actions={
            <>
              <ButtonLink href="#daily" size="lg">
                Latest Articles
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Live Account
              </ButtonLink>
            </>
          }
          aside={<NewsDeskScene id="academy-news" label="Guides" headline={academyArticles[0].title} />}
        />

        <Section tone="light" id="daily" className="scroll-mt-20">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              align="left"
              eyebrow="Daily Trading"
              title={
                <>
                  Latest <span>articles</span>
                </>
              }
            />
            <ButtonLink href={academyLive.newsEvents} variant="outline" size="lg">
              View More
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {academyArticles.map((article, i) => (
              <li key={article.title}>
                <Reveal delay={(i % 2) * 80} className={`group flex h-full gap-5 p-6 ${lightCard}`}>
                  <span aria-hidden className={`size-12 text-base transition group-hover:-rotate-6 ${goldBadge}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col">
                    <h3 className="font-display text-xl leading-snug font-bold text-ink">{article.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{article.excerpt}</p>
                    <a
                      href={academyLive.newsEvents}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand-700 transition group-hover:gap-2.5"
                    >
                      Read more <span aria-hidden>→</span>
                    </a>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="left"
            eyebrow="Weekly Trading"
            title={
              <>
                Weekly <span>analysis</span>
              </>
            }
          />
          <Reveal className={`mt-10 flex flex-col items-start gap-5 p-8 sm:flex-row sm:items-center sm:justify-between ${darkCard}`}>
            <Ribbons id="weekly-analysis" tone="dark" className="inset-0 h-full w-full" />
            <div className="flex items-center gap-5">
              <IconTile name="calendar" tone="dark" />
              <p className="text-base text-white/70">No weekly trading analysis is available right now. Check back soon, or follow the daily market news.</p>
            </div>
            <ButtonLink href="/forex-academy" variant="outline" size="lg">
              Back to Academy
            </ButtonLink>
          </Reveal>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
