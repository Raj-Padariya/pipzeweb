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
import { AcademyHubScene, IconTile, Line, darkCard, lightCard } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { links } from "@/content/site";
import { academyAreas, academyArticles, academyLive, terms } from "@/content/academy";

export const metadata: Metadata = {
  title: "Forex Trading Academy | Pipze Education",
  description: "Free forex courses, e-books, webinars and a trading glossary from the Pipze Trading Academy.",
};

const termPreview = terms.slice(0, 6);

export default function AcademyOverviewPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Academy" }]}
          eyebrow="Pipze Trading Academy"
          title={
            <>
              Learn to trade with the <span>Pipze Academy</span>
            </>
          }
          text="Courses, e-books, webinars and a plain-English glossary — everything you need to go from your first pip to a confident trading plan."
          actions={
            <>
              <ButtonLink href="/forex-academy/courses" size="lg">
                Explore Courses
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Live Account
              </ButtonLink>
            </>
          }
          aside={<AcademyHubScene />}
        />

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="Latest Release"
            title={
              <>
                Guides & <span>Trending</span> reads
              </>
            }
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {academyArticles.map((article, i) => (
              <li key={article.title}>
                <Reveal delay={i * 70} className={`group flex h-full flex-col p-6 ${lightCard}`}>
                  <div className="flex items-center justify-between gap-3">
                    <IconTile name="ebooks" size="sm" />
                    <span className="rounded-full bg-brand-700/10 px-3 py-1 text-xs font-bold tracking-[0.14em] text-brand-700 uppercase">Guides</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg leading-snug font-bold text-ink">{article.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{article.excerpt}</p>
                  <a
                    href={academyLive.newsEvents}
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
            eyebrow="Pipze Trading Academy"
            title={
              <>
                Everything you need to <span>learn trading</span>
              </>
            }
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {academyAreas.map((area, i) => (
              <Reveal key={area.key} delay={(i % 2) * 80} className={`group flex flex-col p-7 ${darkCard}`}>
                <Ribbons id={`academy-area-${area.key}`} tone="dark" className="inset-0 h-full w-full" />
                <Line name={area.key} strokeWidth={1.6} className="pointer-events-none absolute -right-3 -bottom-3 -z-10 size-32 text-white/[0.06] transition duration-500 group-hover:-rotate-6 group-hover:text-gold-400/[0.12]" />
                <IconTile name={area.key} tone="dark" />
                <h3 className="mt-6 font-display text-2xl font-bold text-white">{area.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">{area.text}</p>
                <Link href={area.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 transition group-hover:gap-2.5">
                  Learn more <span aria-hidden>→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="light">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="flex flex-col items-start">
              <SectionHeading
                align="left"
                eyebrow="Trading Terminology"
                title={
                  <>
                    Speak the language of <span>trading</span>
                  </>
                }
                text="Breaking down complex trading jargon into easy-to-understand explanations."
              />
              <ButtonLink href="/forex-academy/terminology" size="lg" className="mt-8">
                See all terms
              </ButtonLink>
            </div>
            <dl className="grid gap-3 sm:grid-cols-2">
              {termPreview.map((t, i) => (
                <Reveal key={t.term} delay={i * 50} className={`p-5 ${lightCard}`}>
                  <dt className="flex items-center gap-3 font-display text-base font-bold text-ink">
                    <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-gold-400 text-sm text-brand-950">{t.term[0]}</span>
                    {t.term}
                  </dt>
                  <dd className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-muted">{t.definition}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
