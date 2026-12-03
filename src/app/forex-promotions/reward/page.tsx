import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Glyph, GlyphTile } from "@/components/art/Art";
import { Coin, PromoStage, Sparkles } from "@/components/promotions/PromoArt";
import { links } from "@/content/site";
import { promoCrumb, rewardFeatures, rewardRedeemables, rewardTierRows, rewardTiers, rewardTiersText } from "@/content/promotions";
import { rewardHero, rewardRedeemText } from "@/content/promotions-more";

export const metadata: Metadata = {
  title: "Pipze Rewards | Pipze",
  description: "Collect P-Points with every trade, complete missions, unlock new tiers and redeem rewards — free spins, cash redemption, vouchers and lucky draw chances.",
};

const featureGlyphs = ["coins", "gift", "target", "trophy", "sparkle"] as const;

function HeroArt() {
  const top = rewardTiers[rewardTiers.length - 1];
  return (
    <PromoStage id="rw-hero" label="Pipze Rewards: collect P-Points and climb from Tier 1 to Tier 4" className="w-full">
      <Sparkles />
      <div className="flex items-center gap-4">
        <Coin className="size-16 text-2xl">P</Coin>
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">{rewardHero.title}</p>
          <p className="font-display text-2xl font-bold">P-Points with every trade</p>
        </div>
      </div>
      <ol className="mt-7 flex items-end gap-2.5" aria-hidden>
        {rewardTiers.map((t, i) => (
          <li key={t.name} className="flex flex-1 flex-col items-center gap-2">
            <span className="font-display text-xs font-bold text-white/70 tabular-nums">{t.values[1]} pts</span>
            <span
              className={`w-full rounded-t-xl ${i === rewardTiers.length - 1 ? "bg-gold-400" : "bg-white/15 ring-1 ring-white/15"}`}
              style={{ height: `${3 + i * 2.25}rem` }}
            />
            <span className="text-xs font-semibold text-white/80">{t.name}</span>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-center text-[11px] text-white/50">Points per million closed trades in national volume</p>
      <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-brand-950">
        <span className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-brand-950 text-gold-400">
            <Glyph name="refresh" className="size-5" />
          </span>
          <span>
            <span className="block text-sm font-bold">{top.name} · Daily Free Spin</span>
            <span className="block text-xs text-brand-900/60">Commission-Free {top.values[3]}</span>
          </span>
        </span>
        <span className="rounded-full bg-gold-400 px-2.5 py-0.5 text-xs font-bold">x{top.values[2]}</span>
      </div>
    </PromoStage>
  );
}

export default function RewardPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, promoCrumb, { label: "Pipze Rewards" }]}
          eyebrow={rewardHero.title}
          title={
            <>
              Reap more rewards <span>as you trade</span>
            </>
          }
          text={
            <>
              {rewardFeatures.map((f) => f.text).join(" ")}
              <span className="mt-3 block text-sm text-white/50">{rewardHero.note}</span>
            </>
          }
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Trade Now
              </ButtonLink>
              <ButtonLink href="#tiers" variant="outline" size="lg">
                Tier benefits
              </ButtonLink>
            </>
          }
          aside={<HeroArt />}
        />

        <Section tone="light">
          <SectionHeading
            align="center"
            eyebrow="How It Works"
            title={
              <>
                Get rewarded with <span>every trade</span>
              </>
            }
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {rewardFeatures.map((f, i) => (
              <li key={f.title}>
                <Reveal delay={i * 70} className="h-full">
                  <div className="h-full rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
                    <GlyphTile name={featureGlyphs[i]} />
                    <h3 className="mt-5 font-display text-lg font-bold text-ink">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="muted">
          <SectionHeading
            align="center"
            eyebrow="Join"
            title={
              <>
                How to join <span>Pipze Rewards</span>
              </>
            }
          />
          <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
            {[
              { title: "New User", text: "Open a live trading account to start collecting P-Points.", cta: "Open Live Account", href: links.register, glyph: "user" as const },
              { title: "Existing User", text: "Log in to your Pipze client portal to start collecting P-Points.", cta: "Log In", href: links.login, glyph: "users" as const },
            ].map((j, i) => (
              <Reveal key={j.title} delay={i * 100} className="h-full">
                <div className="flex h-full flex-col rounded-[1.75rem] bg-white p-7 ring-1 ring-brand-300/40">
                  <GlyphTile name={j.glyph} />
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">{j.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{j.text}</p>
                  <ButtonLink href={j.href} variant={i === 0 ? "primary" : "outline-light"} className="mt-6 w-fit">
                    {j.cta}
                  </ButtonLink>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="dark" glow="center">
          <SectionHeading
            align="center"
            eyebrow="Redeemable Rewards"
            title={
              <>
                Spend your <span>P-Points</span>
              </>
            }
            text={rewardRedeemText}
          />
          <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {rewardRedeemables.map((r, i) => (
              <li key={r.name}>
                <Reveal delay={i * 60} className="h-full">
                  <div className="band-card flex h-full flex-col items-center p-6 text-center">
                    <Coin className="size-16">
                      <Glyph name={r.glyph} className="size-7" />
                    </Coin>
                    <p className="mt-4 font-display text-sm font-bold text-white">{r.name}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="light" id="tiers" className="scroll-mt-20">
          <SectionHeading
            eyebrow="Tier Benefits"
            title={
              <>
                Pipze Rewards <span>tier benefits</span>
              </>
            }
            text={rewardTiersText}
          />
          <Reveal className="mt-12">
            <div className="overflow-x-auto rounded-[1.75rem] ring-1 ring-brand-300/40">
              <table className="w-full min-w-[44rem] border-collapse bg-white text-left text-sm">
                <thead>
                  <tr>
                    <th scope="col" className="bg-surface-muted px-5 py-5 font-display font-bold text-ink">
                      Benefit
                    </th>
                    {rewardTiers.map((t, i) => (
                      <th
                        key={t.name}
                        scope="col"
                        className={`px-5 py-5 text-center font-display text-base font-bold ${
                          i === rewardTiers.length - 1 ? "bg-gold-400 text-brand-950" : "bg-[linear-gradient(150deg,#4a1d80,#2a1260)] text-white"
                        }`}
                      >
                        {t.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {rewardTierRows.map((row, ri) => (
                    <tr key={row}>
                      <th scope="row" className="max-w-[18rem] px-5 py-4 font-medium text-ink">
                        <span className="mr-2 inline-grid size-5 place-items-center rounded-full bg-brand-950 text-[10px] font-bold text-gold-400">{ri + 1}</span>
                        {row}
                      </th>
                      {rewardTiers.map((t, i) => (
                        <td key={t.name} className={`px-5 py-4 text-center font-semibold tabular-nums ${i === rewardTiers.length - 1 ? "bg-gold-400/10 text-brand-800" : "text-ink"}`}>
                          {t.values[ri]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <div className="mt-8">
            <ButtonLink href={links.register} size="lg">
              Open Live Account
            </ButtonLink>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
