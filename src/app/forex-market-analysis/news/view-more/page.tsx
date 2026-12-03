import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { MoreTools } from "@/components/tools/ToolsArt";
import { IconTile, NewsDeskScene, lightCard } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { dailyArticles, newsArchivePage } from "@/content/analysis-tools";

export const metadata: Metadata = {
  title: "Daily Trading Articles | Pipze",
  description: newsArchivePage.text,
};

const [featured, ...rest] = dailyArticles;

export default function NewsViewMorePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Market Analysis", href: "/forex-market-analysis" },
            { label: "News and Analysis", href: "/forex-market-analysis/news" },
            { label: "Daily Trading" },
          ]}
          eyebrow="Daily Trading"
          title={
            <>
              All daily <span>articles</span>
            </>
          }
          text={newsArchivePage.text}
          actions={
            <>
              <ButtonLink href="#articles" size="lg">
                Browse Articles
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Live Account
              </ButtonLink>
            </>
          }
          aside={<NewsDeskScene id="news-archive" label="Daily Trading" headline={featured.title} date={featured.date} />}
        />

        <Section tone="light" id="articles" className="scroll-mt-20">
          <SectionHeading
            eyebrow="Daily Trading"
            title={
              <>
                Market news and <span>analysis</span>
              </>
            }
            text={`${dailyArticles.length} articles · newest first`}
          />

          <Reveal className={`group mt-12 grid overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] ${lightCard}`}>
            <div className="relative isolate flex min-h-56 flex-col justify-between overflow-hidden bg-[linear-gradient(150deg,#4a1d80_0%,#3d1766_55%,#2a0f50_100%)] p-8 text-white">
              <Ribbons id="news-featured" tone="dark" className="inset-0 h-full w-full" />
              <span className="self-start rounded-full bg-gold-400 px-3 py-1 text-xs font-bold tracking-wider text-brand-950 uppercase">Featured</span>
              <IconTile name="news" tone="dark" />
            </div>
            <article className="flex flex-col p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-gold-400/20 px-3 py-1 text-xs font-bold tracking-wider text-brand-900 uppercase">{featured.topic}</span>
                <time className="rounded-full bg-brand-700/10 px-3 py-1 text-xs font-bold tracking-wider text-brand-700 uppercase">{featured.date}</time>
              </div>
              <h3 className="mt-5 font-display text-2xl leading-snug font-bold text-ink">{featured.title}</h3>
              <p className="mt-3 flex-1 text-base leading-relaxed text-muted">{featured.excerpt}</p>
              <a href={featured.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand-700 transition group-hover:gap-2.5">
                Read article <span aria-hidden>→</span>
              </a>
            </article>
          </Reveal>

          <ul className="mt-5 grid gap-5 md:grid-cols-3">
            {rest.map((article, i) => (
              <li key={article.title}>
                <Reveal delay={i * 70} className={`group flex h-full flex-col p-7 ${lightCard}`}>
                  <div className="flex items-center justify-between gap-3">
                    <IconTile name="news" size="sm" />
                    <time className="rounded-full bg-brand-700/10 px-3 py-1 text-xs font-bold tracking-wider text-brand-700 uppercase">{article.date}</time>
                  </div>
                  <span className="mt-5 self-start rounded-full bg-gold-400/20 px-3 py-1 text-[11px] font-bold tracking-wider text-brand-900 uppercase">{article.topic}</span>
                  <h3 className="mt-3 font-display text-lg leading-snug font-bold text-ink">{article.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{article.excerpt}</p>
                  <a href={article.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand-700 transition group-hover:gap-2.5">
                    Read more <span aria-hidden>→</span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="muted">
          <Reveal className={`flex flex-col items-start gap-5 p-8 sm:flex-row sm:items-center sm:justify-between ${lightCard}`}>
            <div className="flex items-center gap-5">
              <IconTile name="calendar" />
              <div>
                <h3 className="font-display text-lg font-bold text-ink">Weekly Trading</h3>
                <p className="mt-1 text-sm text-muted">No weekly trading analysis is available right now. Check the economic calendar for this week&apos;s scheduled releases.</p>
              </div>
            </div>
            <ButtonLink href="/forex-market-analysis/calendar" variant="outline" size="lg">
              Economic Calendar
            </ButtonLink>
          </Reveal>
        </Section>

        <MoreTools />
        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
