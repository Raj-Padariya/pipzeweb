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
import { Glyph, GlyphTile, type GlyphName } from "@/components/art/Art";
import { Avatar, Coin, PromoStage, Sparkles, Voucher } from "@/components/promotions/PromoArt";
import { links } from "@/content/site";
import { promoCrumb, promoRoutes, referEarn, referEligibility, referHero, referPartner, referSteps } from "@/content/promotions";
import { referNote } from "@/content/promotions-more";

export const metadata: Metadata = {
  title: "Refer a Friend | Pipze",
  description: "Refer your friends to Pipze and earn up to $100 bonus for you + $50 for your friend when they fund their account and start live trading. T&C apply.",
};

const stepGlyphs = ["user", "megaphone", "coins"] as const;
const channelGlyphs: Record<string, GlyphName> = { Facebook: "users", Twitter: "megaphone", Email: "document", Blog: "news" };

function HeroArt() {
  return (
    <PromoStage id="rf-hero" label="Refer a Friend: up to $100 for you and $50 for your friend" className="w-full">
      <Sparkles />
      <div className="relative flex items-center justify-between gap-4 px-2">
        <div className="text-center">
          <Avatar initials="You" tone="gold" className="size-16 text-base" />
          <p className="mt-2 text-xs font-semibold text-white/70">You</p>
        </div>
        <div aria-hidden className="relative flex-1">
          <span className="block border-t-2 border-dashed border-gold-400/60" />
          <span className="absolute -top-4 left-1/2 grid size-8 -translate-x-1/2 place-items-center rounded-full bg-gold-400 text-brand-950">
            <Glyph name="handshake" className="size-4.5" />
          </span>
        </div>
        <div className="text-center">
          <Avatar initials="F" tone="purple" className="size-16 text-base" />
          <p className="mt-2 text-xs font-semibold text-white/70">Your friend</p>
        </div>
      </div>
      <Voucher amount={`Up to ${referEarn.you}`} label="Referral bonus for you" className="mt-8 -rotate-2" />
      <div className="relative mt-4 ml-auto flex w-fit items-center gap-3 rounded-2xl bg-white px-4 py-3 text-brand-950 shadow-[0_24px_40px_-20px_rgb(10_2_25/0.8)]">
        <Coin className="size-10 text-sm">{referEarn.friend}</Coin>
        <div>
          <p className="text-sm font-bold">Reward for your friend</p>
          <p className="text-xs text-brand-900/60">{referNote}</p>
        </div>
      </div>
    </PromoStage>
  );
}

export default function ReferAFriendPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, promoCrumb, { label: "Refer a Friend" }]}
          eyebrow="Refer a Friend"
          title={
            <>
              Refer a friend and <span>reap rewards together</span>
            </>
          }
          text={
            <>
              {referHero.text}
              <span className="mt-3 block text-sm text-white/50">{referNote}</span>
            </>
          }
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Opt-in Now
              </ButtonLink>
              <ButtonLink href="#how-to-join" variant="outline" size="lg">
                How to join
              </ButtonLink>
            </>
          }
          aside={<HeroArt />}
        />

        <Section tone="light">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Earn Together"
                title={
                  <>
                    Earn up to <span>{referEarn.you}</span> when you refer a friend
                  </>
                }
                text={referEarn.lead}
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                {referEarn.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <Reveal variant="right">
              <div className="rounded-[2rem] bg-surface-muted p-6 ring-1 ring-brand-300/40 sm:p-8">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: referEarn.you, label: "Bonus for you", kicker: "Up to", dark: true },
                    { value: referEarn.friend, label: "Reward for your friend", kicker: "Plus", dark: false },
                  ].map((r) => (
                    <div
                      key={r.label}
                      className={`rounded-[1.5rem] p-6 text-center ${r.dark ? "bg-[linear-gradient(150deg,#4a1d80_0%,#3a1d70_55%,#2a1260_100%)] text-white" : "bg-gold-400 text-brand-950"}`}
                    >
                      <p className={`text-xs font-bold tracking-[0.18em] uppercase ${r.dark ? "text-gold-400" : "text-brand-800"}`}>{r.kicker}</p>
                      <p className="font-display text-5xl font-extrabold tabular-nums">{r.value}</p>
                      <p className={`mt-1 text-sm font-semibold ${r.dark ? "text-white/70" : "text-brand-900/70"}`}>{r.label}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-sm font-semibold text-ink">Share your personalised link via</p>
                <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {referEarn.channels.map((c) => (
                    <li key={c} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold text-ink ring-1 ring-brand-300/40">
                      <Glyph name={channelGlyphs[c]} className="size-4 text-brand-700" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Section>

        <Section tone="dark" glow="center">
          <div className="band-card relative isolate overflow-hidden p-8 sm:p-12">
            <Glyph name="globe" strokeWidth={1.2} className="pointer-events-none absolute -right-10 -bottom-10 -z-10 size-64 text-white/[0.06]" />
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_auto]">
              <div className="flex items-start gap-5">
                <GlyphTile name="globe" tone="dark" />
                <div>
                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{referEligibility.title}</h2>
                  <p className="mt-2 max-w-xl text-white/70">{referEligibility.text}</p>
                </div>
              </div>
              <div className="flex flex-col items-start gap-3 lg:items-end">
                <ButtonLink href={links.login} size="lg">
                  Check in your client portal
                </ButtonLink>
                <p className="text-sm text-white/70">
                  Not a client?{" "}
                  <a href={links.register} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-400 hover:text-gold-300">
                    Open live account
                  </a>{" "}
                  now.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section tone="light" id="how-to-join" className="scroll-mt-20">
          <SectionHeading
            align="center"
            eyebrow="Pre-Requisites to Join"
            title={
              <>
                Three steps to <span>shared rewards</span>
              </>
            }
          />
          <ol className="relative mt-12 grid gap-5 md:grid-cols-3">
            <span aria-hidden className="absolute top-10 right-[16%] left-[16%] hidden h-px border-t-2 border-dashed border-brand-300/60 md:block" />
            {referSteps.map((s, i) => (
              <li key={s.title} className="relative">
                <Reveal delay={i * 90} className="h-full">
                  <div className="h-full rounded-[1.75rem] bg-white p-7 text-center ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
                    <span className="relative mx-auto grid size-16 place-items-center rounded-full bg-brand-950 text-gold-400 ring-8 ring-surface">
                      <Glyph name={stepGlyphs[i]} className="size-7" />
                      <span className="absolute -top-1 -right-1 grid size-6 place-items-center rounded-full bg-gold-400 text-xs font-bold text-brand-950">{i + 1}</span>
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold text-ink">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex justify-center">
            <ButtonLink href={links.register} size="lg">
              Open Live Account
            </ButtonLink>
          </div>
        </Section>

        <Section tone="muted">
          <div className="theme-dark relative isolate overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#4a1d80_0%,#3a1d70_55%,#2a1260_100%)] p-8 text-white shadow-[0_30px_60px_-30px_rgb(42_18_96/0.9)] sm:p-12">
            <Ribbons id="rf-partner" tone="dark" className="inset-0 h-full w-full" />
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
              <div>
                <p className="text-sm font-bold tracking-[0.2em] text-gold-400 uppercase">Partner Program</p>
                <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">{referPartner.title}</h2>
                <p className="mt-3 max-w-xl text-white/75">{referPartner.text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={promoRoutes.partnerAffiliate} size="lg">
                    Join Now
                  </ButtonLink>
                  <ButtonLink href="/forex-partner-program/overview" variant="outline" size="lg">
                    Learn More
                  </ButtonLink>
                </div>
              </div>
              <ul aria-label="Referral schemes" className="grid grid-cols-2 gap-4">
                {[
                  { name: "CPA", glyph: "coins" as const },
                  { name: "IB", glyph: "handshake" as const },
                ].map((s) => (
                  <li key={s.name} className="rounded-[1.5rem] bg-white/10 p-6 text-center ring-1 ring-white/15 backdrop-blur">
                    <GlyphTile name={s.glyph} tone="dark" className="mx-auto" />
                    <p className="mt-4 font-display text-2xl font-extrabold text-gold-400">{s.name}</p>
                    <p className="text-xs text-white/60">referral scheme</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
