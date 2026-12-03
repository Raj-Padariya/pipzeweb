import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { GlossaryScene, goldBadge, lightCard } from "@/components/academy/AcademyArt";
import { links } from "@/content/site";
import { termLetters, terms, type Term } from "@/content/academy";

export const metadata: Metadata = {
  title: "Forex Terminology Guide | Pipze",
  description: "A plain-English A–Z glossary of forex and trading terms from the Pipze Academy.",
};

const termsByLetter = terms.reduce<Record<string, Term[]>>((groups, term) => {
  const letter = term.term[0].toUpperCase();
  (groups[letter] ??= []).push(term);
  return groups;
}, {});

export default function TerminologyPage() {
  const lettersWithTerms = termLetters.filter((letter) => termsByLetter[letter]);

  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Academy", href: "/forex-academy" }, { label: "Terminology" }]}
          eyebrow="Terminology Terms"
          title={
            <>
              Discover the terms of <span>trading</span>
            </>
          }
          text="Breaking down complex trading jargon into easy-to-understand explanations, with real examples."
          actions={
            <>
              <ButtonLink href="#glossary" size="lg">
                Browse A–Z
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Live Account
              </ButtonLink>
            </>
          }
          aside={<GlossaryScene />}
        />

        <Section tone="light" id="glossary" className="scroll-mt-20">
          <SectionHeading
            align="left"
            eyebrow="A–Z Glossary"
            title={
              <>
                Discover all terms related to <span>finance</span>
              </>
            }
          />
          <nav aria-label="Glossary letters" className="sticky top-32 z-10 mt-10 rounded-[1.75rem] bg-white/95 p-2 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] ring-1 ring-brand-300/40 backdrop-blur">
            <ul className="grid grid-cols-[repeat(13,minmax(0,1fr))] gap-1 lg:grid-cols-[repeat(26,minmax(0,1fr))]">
              {termLetters.map((letter) => {
                const hasTerms = Boolean(termsByLetter[letter]);
                return (
                  <li key={letter}>
                    {hasTerms ? (
                      <a
                        href={`#letter-${letter}`}
                        className="grid h-9 w-full place-items-center rounded-full font-display text-sm font-bold text-brand-700 transition hover:bg-gold-400 hover:text-brand-950 focus-visible:outline-2 focus-visible:outline-brand-700"
                      >
                        {letter}
                      </a>
                    ) : (
                      <span aria-disabled className="grid h-9 w-full place-items-center rounded-full font-display text-sm font-bold text-muted/40">
                        {letter}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-12 space-y-14">
            {lettersWithTerms.map((letter) => (
              <section key={letter} id={`letter-${letter}`} aria-labelledby={`letter-${letter}-title`} className="scroll-mt-64">
                <h2 id={`letter-${letter}-title`} className="flex items-center gap-4 font-display text-2xl font-bold text-brand-950">
                  <span className={`size-14 text-2xl shadow-[0_12px_24px_-10px_rgb(253_206_42/0.9)] ${goldBadge}`}>{letter}</span>
                  <span aria-hidden className="h-px flex-1 bg-line" />
                </h2>
                <dl className="mt-6 grid gap-4 md:grid-cols-2">
                  {termsByLetter[letter].map((t, i) => (
                    <Reveal key={t.term} delay={(i % 2) * 60} className={`p-6 ${lightCard}`}>
                      <dt className="font-display text-lg font-bold text-ink">{t.term}</dt>
                      <dd className="mt-2 text-sm leading-relaxed text-muted">{t.definition}</dd>
                      {t.example && (
                        <dd className="mt-4 rounded-2xl bg-brand-700/[0.06] px-4 py-3 text-sm leading-relaxed text-ink ring-1 ring-brand-300/40">
                          <span className="font-semibold text-brand-700">Example: </span>
                          {t.example}
                        </dd>
                      )}
                    </Reveal>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
            <SectionHeading
              align="left"
              eyebrow="Start Trading with Pipze"
              title={
                <>
                  Put the terms <span>into practice</span>
                </>
              }
              text="Access markets including forex, commodities, indices, shares and more at low cost — open a live account, or practise with virtual funds on a demo account."
            />
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
              <ButtonLink href="/forex-trading-platforms/demo-account" variant="outline" size="lg">
                Try a Demo
              </ButtonLink>
            </div>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
