import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { IconTile, NewsDeskScene, darkCard, goldBadge, lightCard, type IconName } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { links } from "@/content/site";
import { academyNewsArchive, academyNewsMore, type AcademyNewsItem } from "@/content/academy-news-more";

export const metadata: Metadata = {
  title: "All Articles | Pipze Forex News & Events",
  description: "Beginner guides, candlestick patterns, market moves and regional forex guides from the Pipze Academy.",
};

const tagIcons: Record<AcademyNewsItem["tag"], IconName> = {
  Guide: "courses",
  Patterns: "signals",
  Markets: "oil",
  Regional: "globe",
};

const tags = Object.keys(tagIcons) as AcademyNewsItem["tag"][];

export default function AcademyNewsMorePage() {
  const [lead, ...rest] = academyNewsMore;

  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Academy", href: "/forex-academy" },
            { label: "News & Blog", href: "/forex-academy/news-events" },
            { label: "View More" },
          ]}
          eyebrow="Daily Trading"
          title={
            <>
              All <span>articles</span>
            </>
          }
          text="Beginner guides, candlestick patterns, market moves and regional trading guides from the Pipze team."
          actions={
            <>
              <ButtonLink href="#articles" size="lg">
                Browse articles
              </ButtonLink>
              <ButtonLink href="/forex-academy/news-events" variant="outline" size="lg">
                Back to News & Blog
              </ButtonLink>
            </>
          }
          aside={<NewsDeskScene id="academy-news-more" label="Archive" headline={lead.title} />}
        />

        <Section tone="light" id="articles" className="scroll-mt-20">
          <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              align="left"
              eyebrow={`${academyNewsMore.length} articles`}
              title={
                <>
                  Daily <span>trading</span>
                </>
              }
            />
            <ul aria-label="Topics" className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li key={tag} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-ink ring-1 ring-brand-300/40">
                  <IconTile name={tagIcons[tag]} size="sm" className="size-7! rounded-lg! [&>svg]:size-4!" />
                  {tag}
                  <span className="text-muted">{academyNewsMore.filter((a) => a.tag === tag).length}</span>
                </li>
              ))}
            </ul>
          </div>

          <Reveal className="mt-12">
            <a
              href={lead.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group grid gap-6 p-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 sm:grid-cols-[auto_1fr] sm:items-center sm:p-9 ${darkCard}`}
            >
              <Ribbons id="academy-news-lead" tone="dark" className="inset-0 h-full w-full" />
              <IconTile name={tagIcons[lead.tag]} tone="dark" />
              <div>
                <span className="text-xs font-bold tracking-[0.16em] text-gold-400 uppercase">Featured · {lead.tag}</span>
                <h3 className="mt-2 font-display text-2xl leading-snug font-bold text-white sm:text-3xl">{lead.title}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/70">{lead.excerpt}</p>
              </div>
            </a>
          </Reveal>

          <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((article, i) => (
              <li key={article.href}>
                <Reveal delay={(i % 3) * 70} className="h-full">
                  <a
                    href={article.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex h-full flex-col p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${lightCard}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-brand-700/10 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-brand-700 uppercase">
                        {article.tag}
                      </span>
                      <span aria-hidden className={`size-9 text-xs ${goldBadge}`}>
                        {String(i + 2).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg leading-snug font-bold text-ink">{article.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{article.excerpt}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition group-hover:gap-2.5">
                      Read more <span aria-hidden>→</span>
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <ButtonLink href={academyNewsArchive} variant="outline" size="lg">
              Older articles
            </ButtonLink>
            <ButtonLink href={links.register} size="lg">
              Open Live Account
            </ButtonLink>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
