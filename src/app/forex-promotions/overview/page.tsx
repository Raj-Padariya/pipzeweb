import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Ribbons } from "@/components/home5/Platforms";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { Glyph, GlyphTile } from "@/components/art/Art";
import { GiftBox, PromoStage, ScratchTicket, Sparkles, Voucher } from "@/components/promotions/PromoArt";
import { links } from "@/content/site";
import { promoList, promoRoutes, promoTermsLinks, scratchConditions, tradeWinSteps } from "@/content/promotions";

export const metadata: Metadata = {
  title: "Forex Promotions | Pipze",
  description: "Trade & Win prizes, a 100% deposit bonus, daily Scratch & Win cards, Refer a Friend rewards, Pipze Rewards P-Points and the Gold Mission cash draw.",
};

function PromoStackPanel() {
  return (
    <PromoStage id="promo-overview" label="Pipze promotions: Trade & Win vouchers, 100% deposit bonus and Scratch & Win cards" className="aspect-[1.05] w-full">
      <Sparkles />
      <div className="relative grid h-full place-items-center">
        <GiftBox id="ov-gift" className="absolute -top-2 -left-2 size-28 -rotate-12 drop-shadow-[0_20px_20px_rgb(10_2_25/0.5)]" />
        <div className="relative w-full max-w-xs">
          <ScratchTicket id="ov-scratch" value="$25" className="ml-auto w-[78%] rotate-6" />
          <Voucher amount="$2,500" label="Trade & Win · top voucher" sub="2,500 lots" className="relative -mt-14 w-[88%] -rotate-3" />
          <div className="relative -mt-3 ml-auto flex w-fit items-center gap-3 rounded-2xl bg-white px-4 py-3 text-brand-950 shadow-[0_24px_40px_-20px_rgb(10_2_25/0.8)]">
            <span className="grid size-10 place-items-center rounded-xl bg-brand-950 font-display text-sm font-extrabold text-gold-400">100%</span>
            <div>
              <p className="text-sm font-bold">Deposit Bonus</p>
              <p className="text-xs text-brand-900/60">Tradable &amp; withdrawable</p>
            </div>
          </div>
        </div>
      </div>
    </PromoStage>
  );
}

export default function PromotionsOverviewPage() {
  const [tradeWin, , scratch] = promoList;
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Promotions" }]}
          eyebrow="Pipze Promotions"
          title={
            <>
              More rewards for <span>every trade</span>
            </>
          }
          text="Prizes for every lot, a 100% deposit bonus, two free scratch cards a day and rewards for bringing friends. Pick a promotion and start trading."
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open Live Account
              </ButtonLink>
              <ButtonLink href="#all-promotions" variant="outline" size="lg">
                View all promotions
              </ButtonLink>
            </>
          }
          aside={<PromoStackPanel />}
        />

        <Section tone="light" id="all-promotions" className="scroll-mt-20">
          <SectionHeading
            eyebrow="All Promotions"
            title={
              <>
                Choose your <span>reward</span>
              </>
            }
            text="Every promotion is open to verified Pipze clients. Terms and conditions apply to each one."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {promoList.map((p, i) => (
              <li key={p.id} className={i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}>
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <a
                    href={p.href}
                    className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                      i === 0
                        ? "bg-[linear-gradient(150deg,#4a1d80_0%,#3a1d70_55%,#2a1260_100%)] text-white shadow-[0_30px_60px_-30px_rgb(42_18_96/0.9)]"
                        : "bg-white text-ink ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] hover:ring-brand-400/70"
                    }`}
                  >
                    {i === 0 && <Ribbons id="ov-feature" tone="dark" className="inset-0 h-full w-full" />}
                    <Glyph
                      name={p.glyph}
                      strokeWidth={1.2}
                      className={`pointer-events-none absolute -right-6 -bottom-6 -z-10 size-40 transition duration-500 group-hover:rotate-6 ${i === 0 ? "text-white/[0.07]" : "text-brand-500/[0.07]"}`}
                    />
                    <div className="flex items-start justify-between gap-3">
                      <GlyphTile name={p.glyph} tone={i === 0 ? "dark" : "light"} />
                      {p.badge && <span className="rounded-full bg-gold-400 px-3 py-1 text-xs font-bold text-brand-950">{p.badge}</span>}
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-bold">{p.name}</h3>
                    <p className={`mt-1 flex items-baseline gap-2 ${i === 0 ? "text-gold-400" : "text-brand-700"}`}>
                      <span className="font-display text-3xl font-extrabold">{p.value}</span>
                      <span className={`text-sm font-medium ${i === 0 ? "text-white/70" : "text-muted"}`}>{p.valueLabel}</span>
                    </p>
                    <p className={`mt-3 text-sm leading-relaxed ${i === 0 ? "text-white/75" : "text-muted"}`}>{p.text}</p>
                    {i === 0 && (
                      <ol className="mt-6 space-y-2">
                        {tradeWinSteps.map((s, si) => (
                          <li key={s.title} className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2 text-sm ring-1 ring-white/10">
                            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold-400 text-xs font-bold text-brand-950">{si + 1}</span>
                            {s.title}
                          </li>
                        ))}
                      </ol>
                    )}
                    <span className={`mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold ${i === 0 ? "text-gold-400" : "text-brand-700"}`}>
                      Learn more
                      <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow={scratch.name}
                title={
                  <>
                    Two free scratch cards. <span>Every single day.</span>
                  </>
                }
                text={scratch.text}
              />
              <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                {scratchConditions.slice(0, 3).map((c) => (
                  <li key={c.title} className="band-card p-4">
                    <p className="font-display text-2xl font-bold text-gold-400">{c.value}</p>
                    <p className="mt-1 text-sm text-muted">{c.title}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={promoRoutes.scratchWin} size="lg">
                  Explore Scratch &amp; Win
                </ButtonLink>
                <ButtonLink href={promoRoutes.scratchTerms} variant="outline" size="lg">
                  Read the terms
                </ButtonLink>
              </div>
            </div>
            <Reveal variant="right" className="mx-auto w-full max-w-sm">
              <ScratchTicket id="ov-scratch-band" value="$10" label="Trading boost" />
            </Reveal>
          </div>
        </Section>

        <Section tone="light">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
            <Reveal className="relative order-last mx-auto w-full max-w-md lg:order-first">
              <div className="relative isolate overflow-hidden rounded-[2rem] bg-gold-400 p-8 text-brand-950 shadow-[0_30px_50px_-30px_rgb(201_143_0/0.8)]">
                <div aria-hidden className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(115deg,rgb(255_255_255/0.18)_0_2px,transparent_2px_26px)]" />
                <PipzeMark className="pointer-events-none absolute -right-8 -bottom-10 -z-10 size-44 text-brand-950/[0.08]" />
                <p className="text-sm font-bold tracking-[0.2em] uppercase">Trade &amp; Win</p>
                <p className="mt-2 font-display text-6xl font-extrabold tracking-tight">26</p>
                <p className="text-sm font-semibold">prizes across tours, merch and cash</p>
                <div className="mt-6 grid gap-2">
                  {["$5 voucher · 5 lots", "Goa tour · 250 lots", "$2,500 voucher · 2,500 lots"].map((t) => (
                    <span key={t} className="flex items-center gap-2 rounded-xl bg-brand-950 px-4 py-2.5 text-sm font-semibold text-white">
                      <Glyph name="check" className="size-4 text-gold-400" strokeWidth={2.6} />
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
            <div>
              <SectionHeading
                eyebrow={tradeWin.name}
                title={
                  <>
                    Every lot counts. <span>Every prize unlocks.</span>
                  </>
                }
                text={tradeWin.text}
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={promoRoutes.tradeWin} size="lg">
                  View Prize Catalog
                </ButtonLink>
                <ButtonLink href={promoRoutes.tourTerms} variant="outline-light" size="lg">
                  Tour terms
                </ButtonLink>
              </div>
            </div>
          </div>
        </Section>

        <Section tone="muted">
          <SectionHeading
            align="center"
            eyebrow="Terms & Conditions"
            title={
              <>
                Fair, transparent, <span>always.</span>
              </>
            }
            text="Read the full terms for each promotion before you take part."
          />
          <ul className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
            {promoTermsLinks.map((t, i) => (
              <li key={t.href}>
                <Reveal delay={i * 70} className="h-full">
                  <a
                    href={t.href}
                    className="group flex h-full items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-brand-300/40 transition hover:-translate-y-0.5 hover:ring-brand-500"
                  >
                    <GlyphTile name="document" size="sm" />
                    <span className="font-display font-semibold text-ink">{t.label}</span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
