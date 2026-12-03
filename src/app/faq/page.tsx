import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Faq } from "@/components/inner/Faq";
import { Tile, lightCard, purpleFill } from "@/components/inner/FundingFeesArt";
import { Ribbons } from "@/components/home5/Platforms";
import { StrokeIcon } from "@/components/company/CompanyArt";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { faqCategories, faqHero } from "@/content/company-help";

export const metadata: Metadata = {
  title: "FAQ | Pipze",
  description: faqHero.text,
};

const categoryIndex = (
  <div className={`animate-pass-in p-5 sm:p-6 ${lightCard}`}>
    <p className="px-1 text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">Browse by category</p>
    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
      {faqCategories.map((c, i) => (
        <li key={c.id} style={{ animationDelay: `${200 + i * 80}ms` }} className="animate-pass-in">
          <a href={`#${c.id}`} className="group flex items-center gap-3 rounded-2xl bg-surface-muted p-3 ring-1 ring-brand-300/40 transition hover:bg-brand-700/10">
            <Tile glyph={c.glyph} size="sm" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-ink">{c.title}</span>
              <span className="text-xs text-muted">{c.items.length} questions</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default function FaqPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Help Center", href: "/help-center" }, { label: "FAQ" }]}
          eyebrow={faqHero.eyebrow}
          title={
            <>
              Frequently Asked <span>Questions</span>
            </>
          }
          text={faqHero.text}
          actions={
            <>
              <ButtonLink href={`#${faqCategories[0].id}`} size="lg">
                Getting Started
              </ButtonLink>
              <ButtonLink href="/help-center" variant="outline" size="lg">
                Search Help Center
              </ButtonLink>
            </>
          }
          aside={categoryIndex}
        />

        <Section tone="light">
          <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
            <nav aria-label="FAQ categories" className="lg:sticky lg:top-28 lg:self-start">
              <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
                {faqCategories.map((c) => (
                  <li key={c.id} className="shrink-0">
                    <a
                      href={`#${c.id}`}
                      className="flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-muted ring-1 ring-line transition hover:bg-surface-muted hover:text-ink lg:rounded-2xl lg:ring-0"
                    >
                      <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-gold-400" />
                      {c.title}
                      <span className="ml-auto text-xs text-brand-700">{c.items.length}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className={`relative isolate mt-6 hidden overflow-hidden rounded-[1.5rem] p-5 text-white lg:block ${purpleFill}`}>
                <Ribbons id="faq-help" tone="dark" className="inset-0 h-full w-full" />
                <p className="font-display text-lg font-bold">Still have questions?</p>
                <p className="mt-1 text-sm text-white/70">Our support team is available 24/7.</p>
                <a href="/contact" className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold-400 px-4 py-2 text-sm font-semibold text-brand-950 hover:bg-gold-300">
                  Contact us
                  <StrokeIcon name="arrow" className="size-4" />
                </a>
              </div>
            </nav>

            <div className="space-y-16">
              {faqCategories.map((c) => (
                <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-28">
                  <Reveal className="flex items-center gap-4 border-b border-line pb-5">
                    <Tile glyph={c.glyph} size="lg" />
                    <div>
                      <h2 id={`${c.id}-title`} className="section-title text-2xl font-bold text-ink sm:text-3xl">
                        {c.title}
                      </h2>
                      <p className="mt-1 text-sm text-muted">{c.text}</p>
                    </div>
                  </Reveal>
                  <div className="-mt-6">
                    <Faq items={c.items} />
                  </div>
                </section>
              ))}
            </div>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <Reveal className="band-card relative isolate flex flex-col items-start gap-6 overflow-hidden p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <Ribbons id="faq-cta" tone="dark" className="inset-0 h-full w-full opacity-60" />
            <div>
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Can&apos;t find your answer?</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">Explore step-by-step guides, FAQs, and tutorials — or raise a support request and we&apos;ll get back within 24 hours.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact#contact-form" size="lg">
                Submit a Ticket
              </ButtonLink>
              <ButtonLink href={links.whatsapp} variant="outline" size="lg">
                Chat With Us
              </ButtonLink>
            </div>
          </Reveal>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
