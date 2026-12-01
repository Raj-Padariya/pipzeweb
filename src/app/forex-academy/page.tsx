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
import { AcademyIcon } from "@/components/academy/AcademyIcon";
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
                <Reveal delay={i * 70} className="group flex h-full flex-col rounded-[24px] border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-brand-700/30">
                  <span className="text-xs font-semibold tracking-wider text-brand-700 uppercase">Guides</span>
                  <h3 className="mt-3 font-display text-lg leading-snug font-bold text-ink">{article.title}</h3>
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
              <Reveal key={area.key} delay={(i % 2) * 80} className="band-card group flex flex-col rounded-[28px] p-7 transition hover:-translate-y-1">
                <span className="grid size-14 place-items-center rounded-2xl bg-white text-brand-700 transition group-hover:bg-gold-300">
                  <AcademyIcon name={area.key} className="size-7" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-ink">{area.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{area.text}</p>
                <Link href={area.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition group-hover:gap-2.5">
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
                <Reveal key={t.term} delay={i * 50} className="rounded-2xl border border-line bg-white p-5">
                  <dt className="font-display text-base font-bold text-ink">{t.term}</dt>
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
