import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Faq } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { Ribbons } from "@/components/home5/Platforms";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Glyph, GlyphTile } from "@/components/art/Art";
import { PromoStage, Sparkles, Voucher } from "@/components/promotions/PromoArt";
import { BonusCalculator } from "@/components/promotions/BonusCalculator";
import { NumberedTerms } from "@/components/promotions/NumberedTerms";
import { links } from "@/content/site";
import { depositBonusCompare, depositBonusHero, depositBonusSteps, depositBonusTerms, promoCrumb } from "@/content/promotions";
import { depositBonusFaqs, depositBonusHighlights, depositBonusPlatforms } from "@/content/promotions-more";

export const metadata: Metadata = {
  title: "100% Deposit Bonus | Pipze",
  description: "Boost your balance with a 100% deposit bonus — tradable, and withdrawable once you trade 1 standard lot for every $2 of bonus. Minimum deposit $100, bonus up to $3,000.",
};

const stepGlyphs = ["user", "wallet", "bolt", "coins"] as const;

function HeroArt() {
  const [, withBonus] = depositBonusCompare;
  const free = withBonus.rows.find(([k]) => k === "Free Margin")?.[1];
  return (
    <PromoStage id="db-hero" label="100% deposit bonus: a $300 deposit plus a $300 bonus gives $600 free margin" className="w-full">
      <Sparkles />
      <p className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">Deposit bonus</p>
      <p className="mt-2 font-display text-7xl leading-none font-extrabold tracking-tight sm:text-8xl">100%</p>
      <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center">
        <div className="rounded-2xl bg-white/10 px-3 py-4 ring-1 ring-white/15">
          <p className="text-xs text-white/60">You deposit</p>
          <p className="font-display text-2xl font-bold tabular-nums">$300</p>
        </div>
        <span className="font-display text-2xl font-bold text-gold-400">+</span>
        <div className="rounded-2xl bg-gold-400 px-3 py-4 text-brand-950">
          <p className="text-xs font-semibold text-brand-900/70">We add</p>
          <p className="font-display text-2xl font-bold tabular-nums">$300</p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
        <span className="text-sm text-white/70">Free margin</span>
        <span className="font-display text-xl font-bold text-gold-400 tabular-nums">{free}</span>
      </div>
      <Voucher amount="$3,000" label="Maximum bonus" sub="Minimum deposit $100" className="mt-5 -rotate-2" />
    </PromoStage>
  );
}

export default function DepositBonusPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, promoCrumb, { label: "Deposit Bonus" }]}
          eyebrow="100% Deposit Bonus"
          title={
            <>
              Boost your balance with a <span>100% Deposit Bonus</span>
            </>
          }
          text={depositBonusHero.text}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Start Trading
              </ButtonLink>
              <ButtonLink href="#calculator" variant="outline" size="lg">
                Calculate your lots
              </ButtonLink>
            </>
          }
          aside={<HeroArt />}
        />

        <Section tone="dark">
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {depositBonusHighlights.map((s, i) => (
              <li key={s.label}>
                <Reveal delay={i * 70} className="h-full">
                  <div className="band-card h-full p-6 text-center">
                    <p className="font-display text-4xl font-extrabold text-gold-400">{s.value}</p>
                    <p className="mt-1 text-sm text-muted">{s.label}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="How It Works"
            title={
              <>
                Four steps to <span>double your deposit</span>
              </>
            }
          />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {depositBonusSteps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="relative flex h-full flex-col rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
                    <span aria-hidden className="absolute top-5 right-6 font-display text-5xl font-extrabold text-brand-500/10">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <GlyphTile name={stepGlyphs[i]} />
                    <h3 className="mt-5 font-display text-lg font-bold text-ink">{s.title}</h3>
                    {i === 0 ? (
                      <ul className="mt-3 grid gap-2">
                        {depositBonusPlatforms.map((p) => (
                          <li key={p.name} className="rounded-xl bg-surface-muted px-3 py-2.5 ring-1 ring-brand-300/30">
                            <p className="text-sm font-semibold text-ink">{p.name}</p>
                            <p className="text-xs leading-relaxed text-muted">{p.text}</p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                    )}
                    {i === 3 && (
                      <a href="#calculator" className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-700 hover:text-brand-500">
                        Calculate it
                        <Glyph name="arrowDown" className="size-3.5" />
                      </a>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section tone="dark" glow="center" id="calculator" className="scroll-mt-20">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Bonus Calculator"
                title={
                  <>
                    Withdraw your <span>bonus funds</span>
                  </>
                }
                text="To withdraw the bonus amount, you'll need to trade a certain number of lots. Here's how to calculate it based on your deposit amount."
              />
              <ul className="mt-8 grid gap-3">
                {["1 standard lot for every $2 of bonus", "Trades closed in under 3 minutes don't count", "Meet the volume within 30 days of deposit"].map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm text-white/85">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
                      <Glyph name="check" className="size-3.5" strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <Reveal variant="right">
              <BonusCalculator />
            </Reveal>
          </div>
        </Section>

        <Section tone="muted">
          <SectionHeading
            align="center"
            eyebrow="Bonus in Action"
            title={
              <>
                Trade more and get <span>more profit</span>
              </>
            }
            text="The same $300 deposit on EURUSD — with and without the 100% bonus."
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            {depositBonusCompare.map((c, i) => {
              const on = i === 1;
              return (
                <Reveal key={c.title} delay={i * 100} className="h-full">
                  <div
                    className={`relative isolate h-full overflow-hidden rounded-[1.75rem] p-7 ${
                      on
                        ? "bg-[linear-gradient(150deg,#4a1d80_0%,#3a1d70_55%,#2a1260_100%)] text-white shadow-[0_30px_60px_-30px_rgb(42_18_96/0.9)]"
                        : "bg-white text-ink ring-1 ring-brand-300/40"
                    }`}
                  >
                    {on && <Ribbons id="db-compare" tone="dark" className="inset-0 h-full w-full" />}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-display text-xl font-bold">{c.title}</h3>
                      <span className={`rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase ${on ? "bg-gold-400 text-brand-950" : "bg-brand-950 text-white"}`}>
                        {c.order}
                      </span>
                    </div>
                    <div className="mt-6">
                      <p className={`text-xs font-semibold ${on ? "text-white/60" : "text-muted"}`}>Free margin</p>
                      <div className={`mt-2 h-3 rounded-full ${on ? "bg-white/15" : "bg-surface-muted"}`}>
                        <div className={`h-full rounded-full ${on ? "w-full bg-gold-400" : "w-1/2 bg-brand-500"}`} />
                      </div>
                    </div>
                    <dl className={`mt-6 divide-y ${on ? "divide-white/10" : "divide-line"}`}>
                      {c.rows.map(([k, v]) => (
                        <div key={k} className="flex items-center justify-between gap-4 py-3">
                          <dt className={`text-sm ${on ? "text-white/70" : "text-muted"}`}>{k}</dt>
                          <dd className={`text-right font-display font-bold tabular-nums ${k === "Profit" ? (on ? "text-2xl text-gold-400" : "text-2xl text-brand-700") : ""}`}>{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            eyebrow="Terms & Conditions"
            title={
              <>
                100% Deposit Bonus – <span>specific terms</span>
              </>
            }
          />
          <NumberedTerms items={depositBonusTerms} className="mt-10 md:grid-cols-2" />
        </Section>

        <Section tone="muted">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Deposit bonus <span>questions</span>
                </>
              }
              text="Answers taken from the 100% Deposit Bonus terms."
            />
            <Faq items={depositBonusFaqs} />
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
