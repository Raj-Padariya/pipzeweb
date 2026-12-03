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
import { Glyph } from "@/components/art/Art";
import { GiftBox, PrizeVisual, PromoStage, Sparkles } from "@/components/promotions/PromoArt";
import { NumberedTerms } from "@/components/promotions/NumberedTerms";
import { links } from "@/content/site";
import { giveawayHero, giveawayHighlights, giveawayRules, prizes, promoCrumb, promoRoutes } from "@/content/promotions";
import { giveawayFaqs } from "@/content/promotions-more";

export const metadata: Metadata = {
  title: "Giveaway | Pipze",
  description: "Get your classy gifts for trading — choose a gift with free delivery. Read the deposit bonus promotion rules that apply.",
};

const merch = prizes.filter((p) => p.category === "merch");

// Worked examples restated from rules 7, 8 and 12 of the promotion rules.
const bonusExample = [
  { day: "Monday", title: "Deposit $100", text: "You fund your account and start trading.", glyph: "wallet" as const },
  { day: "Wednesday", title: "Claim a $50 bonus", text: "Volume calculation for the bonus starts now — trades before Wednesday don't count.", glyph: "gift" as const },
  { day: "Then", title: "Trade 25 lots", text: "(Bonus amount) / 2 standard lots: $50 / 2 = 25 lots to withdraw the bonus.", glyph: "chart" as const },
  { day: "Hourly", title: "Bonus moves to balance", text: "Once the volume is complete the bonus leaves your credit and lands in your balance.", glyph: "check" as const },
];

function HeroArt() {
  return (
    <PromoStage id="gv-hero" label="A gold Pipze gift box: choose a gift, free delivery" className="w-full">
      <Sparkles />
      <div className="relative grid place-items-center py-4">
        <span aria-hidden className="absolute size-56 rounded-full bg-gold-400/20 blur-3xl" />
        <GiftBox id="gv-gift" className="relative size-56 drop-shadow-[0_30px_30px_rgb(10_2_25/0.5)] sm:size-64" />
      </div>
      <ul className="mt-2 grid grid-cols-2 gap-3">
        {giveawayHero.perks.map((p, i) => (
          <li key={p} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15 backdrop-blur">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
              <Glyph name={i === 0 ? "gift" : "globe"} className="size-4" />
            </span>
            <span className="text-sm font-semibold">{p}</span>
          </li>
        ))}
      </ul>
    </PromoStage>
  );
}

export default function GiveawayPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, promoCrumb, { label: "Giveaway" }]}
          eyebrow="Giveaway"
          title={
            <>
              Get your classy gifts <span>for trading</span>
            </>
          }
          text={`${giveawayHero.perks.join(" · ")}.`}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Start Trading
              </ButtonLink>
              <ButtonLink href="#rules" variant="outline" size="lg">
                Promotion rules
              </ButtonLink>
            </>
          }
          aside={<HeroArt />}
        />

        <Section tone="dark">
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {giveawayHighlights.map((s, i) => (
              <li key={s.label}>
                <Reveal delay={i * 70} className="h-full">
                  <div className="band-card h-full p-6 text-center">
                    <p className="font-display text-3xl font-extrabold text-gold-400 sm:text-4xl">{s.value}</p>
                    <p className="mt-1 text-sm text-muted">{s.label}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="light">
          <SectionHeading
            eyebrow="Gifts"
            title={
              <>
                Official Pipze <span>merchandise</span>
              </>
            }
            text="Branded gifts unlocked by the lots you trade in Trade & Win."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {merch.map((p, i) => (
              <li key={p.name}>
                <Reveal delay={i * 70} className="h-full">
                  <div className="flex h-full flex-col rounded-[1.75rem] bg-white p-3 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
                    <PrizeVisual prize={p} />
                    <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
                      <h3 className="font-display font-bold text-ink">{p.name}</h3>
                      <p className="mt-auto flex items-center gap-2 pt-3 text-sm font-semibold text-brand-700">
                        <Glyph name="chart" className="size-4" />
                        {p.lots} lots
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <ButtonLink href={promoRoutes.tradeWin} variant="outline-light" size="lg">
              View the full prize catalog
            </ButtonLink>
          </div>
        </Section>

        <Section tone="muted">
          <SectionHeading
            align="center"
            eyebrow="How a Bonus Works"
            title={
              <>
                From deposit to <span>withdrawable bonus</span>
              </>
            }
            text="A worked example taken from the promotion rules."
          />
          <ol className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden className="absolute top-8 right-[12%] left-[12%] hidden h-px border-t-2 border-dashed border-brand-300/60 lg:block" />
            {bonusExample.map((s, i) => (
              <li key={s.title} className="relative text-center">
                <Reveal delay={i * 80}>
                  <span className="relative mx-auto grid size-16 place-items-center rounded-full bg-brand-950 text-gold-400 ring-8 ring-surface-muted">
                    <Glyph name={s.glyph} className="size-7" />
                  </span>
                  <p className="mt-5 text-xs font-bold tracking-[0.18em] text-brand-700 uppercase">{s.day}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal className="mx-auto mt-12 max-w-4xl">
            <div className="theme-dark relative isolate flex flex-col gap-4 overflow-hidden rounded-[1.75rem] bg-[linear-gradient(150deg,#4a1d80_0%,#3a1d70_55%,#2a1260_100%)] p-7 text-white sm:flex-row sm:items-center">
              <Ribbons id="gv-warn" tone="dark" className="inset-0 h-full w-full" />
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold-400 text-brand-950">
                <Glyph name="info" className="size-6" />
              </span>
              <p className="text-sm leading-relaxed text-white/85">
                If you deposit $100, receive a $50 bonus and then withdraw $100, the bonus will be cancelled. However, if you make a profit, you can withdraw the profit made
                anytime, and it will not affect your bonus.
              </p>
            </div>
          </Reveal>
        </Section>

        <Section tone="light" id="rules" className="scroll-mt-20">
          <SectionHeading
            eyebrow="Promotion Rules"
            title={
              <>
                The rules, <span>in full</span>
              </>
            }
          />
          <NumberedTerms items={giveawayRules} className="mt-10 md:grid-cols-2" />
        </Section>

        <Section tone="muted">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Giveaway <span>questions</span>
                </>
              }
              text="Answers taken from the promotion rules."
            />
            <Faq items={giveawayFaqs} />
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
