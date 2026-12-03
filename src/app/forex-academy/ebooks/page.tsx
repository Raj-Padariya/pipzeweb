import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { EbookShelfScene, IconTile, Line, lightCard } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { links } from "@/content/site";
import { academyLive, ebooks } from "@/content/academy";

export const metadata: Metadata = {
  title: "Free Forex Trading Ebooks | Pipze",
  description: "Download free Pipze trading e-books covering market fundamentals, forex basics, risk management and trading psychology.",
};

export default function EbooksPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Academy", href: "/forex-academy" }, { label: "eBooks" }]}
          eyebrow="Free trading guides"
          title={
            <>
              You&apos;re one step closer to <span>mastering trading</span>
            </>
          }
          text="Explore our collection of free trading e-books, crafted to enrich your trading knowledge with expert insights and practical techniques."
          actions={
            <>
              <ButtonLink href="#ebooks" size="lg">
                Browse eBooks
              </ButtonLink>
              <ButtonLink href={links.register} variant="outline" size="lg">
                Open Live Account
              </ButtonLink>
            </>
          }
          aside={<EbookShelfScene />}
        />

        <Section tone="light" id="ebooks" className="scroll-mt-20">
          <SectionHeading
            align="left"
            eyebrow="Pipze eBooks"
            title={
              <>
                Learn at your own <span>pace</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {ebooks.map((book, i) => (
              <Reveal key={book.title} delay={i * 90} className={`group flex flex-col overflow-hidden ${lightCard}`}>
                <div className="relative isolate flex items-end gap-4 overflow-hidden bg-[linear-gradient(150deg,#4a1d80_0%,#3d1766_55%,#2a0f50_100%)] p-6 text-white">
                  <Ribbons id={`ebook-${i}`} tone="dark" className="inset-0 h-full w-full" />
                  <PipzeMark className="pointer-events-none absolute -top-6 -right-6 -z-10 size-32 text-white/[0.06] transition duration-500 group-hover:rotate-6" />
                  <IconTile name="ebooks" tone="dark" size="sm" />
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] text-gold-400 uppercase">eBook {i + 1}</p>
                    <h3 className="mt-1 font-display text-xl leading-snug font-bold">{book.title}</h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm font-semibold text-ink">{book.subtitle}</p>
                  <ul className="mt-4 flex-1 space-y-4">
                    {book.points.map((point) => (
                      <li key={point.title} className="flex gap-3">
                        <span aria-hidden className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
                          <Line name="check" strokeWidth={3} className="size-3" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ink">{point.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-muted">{point.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href={academyLive.ebooks} size="lg" className="mt-8 self-start">
                    Download Now
                  </ButtonLink>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
            <SectionHeading
              align="left"
              eyebrow="Education. Discipline. Growth."
              title={
                <>
                  Turn reading into <span>real trading</span>
                </>
              }
              text="Practise what you learn on a free demo account, then move to a live account when you're ready — with spreads from 0.0 pips and 1,000+ CFD instruments."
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
