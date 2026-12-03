import type { Metadata } from "next";
import Image from "next/image";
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
import { Glyph, GlyphTile, PhoneMock } from "@/components/art/Art";
import { Avatar, PromoStage, Sparkles, Voucher } from "@/components/promotions/PromoArt";
import { PrizeCatalog } from "@/components/promotions/PrizeCatalog";
import { links } from "@/content/site";
import {
  promoCrumb,
  promoRoutes,
  tradeWinApp,
  tradeWinFaqs,
  tradeWinHero,
  tradeWinLeaders,
  tradeWinRedemption,
  tradeWinRules,
  tradeWinSteps,
  tradeWinStats,
  tradeWinStories,
} from "@/content/promotions";

export const metadata: Metadata = {
  title: "Trade & Win | Pipze",
  description: "Every lot you trade brings you closer to real rewards — cash credits, branded merchandise, tours and exclusive vouchers. The more you trade, the bigger the prize.",
};

const stepGlyphs = ["user", "chart", "target", "gift"] as const;
const redemptionGlyphs = ["signal", "bolt", "phone", "check"] as const;

const termsLinks = [
  { label: "Trade & Win Terms", href: promoRoutes.tradeWinTerms },
  { label: "Tour Rewards Terms", href: promoRoutes.tourTerms },
  { label: "Gold Mission Terms", href: promoRoutes.goldTerms },
];

function HeroArt() {
  const [first, ...rest] = tradeWinHero.featured;
  return (
    <PromoStage id="tw-hero" label="Trade & Win milestones: cash credits and a Goa beach tour unlocked by lots traded" className="w-full">
      <Sparkles />
      <p className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">Featured milestones</p>
      <Voucher amount={first.name.replace(" Cash Credit", "")} label="Cash Credit" sub={first.lots} className="mt-4 -rotate-2" />
      <ul className="mt-4 grid gap-2.5">
        {rest.map((f) => (
          <li key={f.name} className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15 backdrop-blur">
            <span className="flex items-center gap-3 font-semibold">
              <Glyph name={f.name.includes("Tour") ? "globe" : "coins"} className="size-5 text-gold-400" />
              {f.name}
            </span>
            <span className="rounded-full bg-gold-400 px-2.5 py-0.5 text-xs font-bold text-brand-950">{f.lots}</span>
          </li>
        ))}
      </ul>
    </PromoStage>
  );
}

export default function TradeAndWinPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, promoCrumb, { label: "Trade & Win" }]}
          eyebrow={tradeWinHero.eyebrow}
          title={
            <>
              Trade more. <span>Win more.</span>
            </>
          }
          text={tradeWinHero.text}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Start Trading Now
              </ButtonLink>
              <ButtonLink href="#prizes" variant="outline" size="lg">
                Browse Prizes
              </ButtonLink>
            </>
          }
          aside={<HeroArt />}
        />

        <Section tone="dark">
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {tradeWinStats.map((s, i) => (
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
                Four steps to <span>your prize</span>
              </>
            }
          />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {tradeWinSteps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="relative h-full rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
                    <span aria-hidden className="absolute top-5 right-6 font-display text-5xl font-extrabold text-brand-500/10">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <GlyphTile name={stepGlyphs[i]} />
                    <h3 className="mt-5 font-display text-lg font-bold text-ink">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section tone="muted" id="prizes" className="scroll-mt-20">
          <SectionHeading
            eyebrow="Prize Catalog"
            title={
              <>
                Pick your <span>milestone</span>
              </>
            }
            text="Tours, official Pipze merchandise and cash & voucher credits — each unlocked by the lots you trade."
          />
          <PrizeCatalog />
        </Section>

        <Section tone="dark" glow="center">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <SectionHeading
              eyebrow="Leaderboard"
              title={
                <>
                  This month&apos;s <span>top traders</span>
                </>
              }
              text="Clients who have reached the biggest Trade & Win milestones."
            />
            <Reveal variant="right">
              <ol className="band-card divide-y divide-white/10 overflow-hidden p-2">
                {tradeWinLeaders.map((l, i) => (
                  <li key={l.name} className="flex items-center gap-4 rounded-2xl px-4 py-4">
                    <span className={`grid size-8 shrink-0 place-items-center rounded-full font-display text-sm font-bold ${i === 0 ? "bg-gold-400 text-brand-950" : "bg-white/10 text-white"}`}>
                      {i + 1}
                    </span>
                    <Avatar initials={l.initials} tone={i === 0 ? "gold" : "purple"} className="size-11" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-white">
                        {l.name} <span className="text-sm font-normal text-white/55">· {l.country}</span>
                      </p>
                      <p className="truncate text-xs text-white/55">{l.place}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display font-bold text-gold-400 tabular-nums">{l.lots} lots</p>
                      <p className="text-xs text-white/60">{l.prize}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="Redemption"
            title={
              <>
                From milestone to <span>prize</span>
              </>
            }
          />
          <ol className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden className="absolute top-8 right-[12%] left-[12%] hidden h-px border-t-2 border-dashed border-brand-300/60 lg:block" />
            {tradeWinRedemption.map((s, i) => (
              <li key={s.title} className="relative text-center">
                <Reveal delay={i * 80}>
                  <span className="relative mx-auto grid size-16 place-items-center rounded-full bg-brand-950 text-gold-400 ring-8 ring-surface">
                    <Glyph name={redemptionGlyphs[i]} className="size-7" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section tone="muted">
          <SectionHeading
            eyebrow="Winner Stories"
            title={
              <>
                Real traders, <span>real rewards</span>
              </>
            }
          />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {tradeWinStories.map((s, i) => (
              <li key={s.name}>
                <Reveal delay={i * 80} className="h-full">
                  <figure className="flex h-full flex-col rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-300/40">
                    <span className="w-fit rounded-full bg-gold-400/20 px-3 py-1 text-xs font-bold text-brand-800">{s.prize}</span>
                    <blockquote className="mt-4 flex-1 leading-relaxed text-ink">&ldquo;{s.quote}&rdquo;</blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                      <Avatar initials={s.initials} tone="purple" className="size-10" />
                      <span>
                        <span className="block font-semibold text-ink">{s.name}</span>
                        <span className="block text-xs text-muted">{s.place}</span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading eyebrow="Pipze App" title={tradeWinApp.title} text={tradeWinApp.text} />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {tradeWinApp.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm text-white/85">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
                      <Glyph name="check" className="size-3.5" strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={links.pipproApp} target="_blank" rel="noopener noreferrer" aria-label="Get it on Google Play">
                  <Image src="/images/platform/mt5-broker/google-play.png" alt="" width={162} height={48} className="h-12 w-auto" />
                </a>
                <a href={links.mt5Ios} target="_blank" rel="noopener noreferrer" aria-label="Download on the App Store">
                  <Image src="/images/app-store.png" alt="" width={162} height={48} className="h-12 w-auto" />
                </a>
              </div>
            </div>
            <Reveal variant="right" className="relative isolate mx-auto w-full max-w-xs">
              <Ribbons id="tw-app" tone="dark" className="-inset-16 h-[calc(100%+8rem)] w-[calc(100%+8rem)]" />
              <PhoneMock tilt>
                <div className="flex h-full flex-col gap-3 bg-[linear-gradient(170deg,#3a1d70,#2a1260)] p-4 text-white">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-gold-400 uppercase">Trade &amp; Win</p>
                  <div className="rounded-2xl bg-white/10 p-3">
                    <p className="text-xs text-white/60">Lots traded</p>
                    <p className="font-display text-3xl font-extrabold tabular-nums">186.4</p>
                    <div className="mt-2 h-2 rounded-full bg-white/15">
                      <div className="h-full w-3/4 rounded-full bg-gold-400" />
                    </div>
                    <p className="mt-1.5 text-[10px] text-white/60">63.6 lots to Goa Beach Tour</p>
                  </div>
                  <Voucher amount="$150" label="Unlocked" sub="150 lots" className="scale-90" />
                  <span className="mt-auto rounded-xl bg-gold-400 py-2.5 text-center text-sm font-bold text-brand-950">Redeem Now</span>
                </div>
              </PhoneMock>
            </Reveal>
          </div>
        </Section>

        <Section tone="light">
          <SectionHeading
            eyebrow="Promotion Rules"
            title={
              <>
                Play fair, <span>win big</span>
              </>
            }
          />
          <ol className="mt-10 grid gap-4 md:grid-cols-2">
            {tradeWinRules.map((r, i) => (
              <li key={r.title} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-brand-300/40">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-950 font-display text-sm font-bold text-gold-400 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display font-bold text-ink">{r.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{r.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            {termsLinks.map((t) => (
              <ButtonLink key={t.href} href={t.href} variant="outline-light" size="sm">
                {t.label}
              </ButtonLink>
            ))}
          </div>
        </Section>

        <Section tone="muted">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Trade &amp; Win <span>questions</span>
                </>
              }
              text="Answers taken from the Trade & Win promotion rules."
            />
            <Faq items={tradeWinFaqs} />
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
