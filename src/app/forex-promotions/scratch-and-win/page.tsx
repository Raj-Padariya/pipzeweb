import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Faq } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { Ribbons } from "@/components/home5/Platforms";
import { ScratchWin } from "@/components/home5/ScratchWin";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Glyph, GlyphTile, PhoneMock } from "@/components/art/Art";
import { PromoStage, ScratchTicket, Sparkles, Voucher } from "@/components/promotions/PromoArt";
import { links } from "@/content/site";
import {
  promoCrumb,
  promoRoutes,
  scratchApp,
  scratchConditions,
  scratchFaqs,
  scratchHero,
  scratchSteps,
  scratchTiers,
  scratchWindows,
  scratchWindowsNote,
} from "@/content/promotions";
import { pipzeAppStoreUrl, scratchAppPreview, scratchCopy } from "@/content/promotions-more";

export const metadata: Metadata = {
  title: "Scratch & Win | Pipze",
  description: "Two free scratch cards every day at 8:00 AM and 8:00 PM UAE time. Scratch one, get trading credit in your account and start trading. KYC required, T&C apply.",
};

const conditionGlyphs = ["chart", "clock", "target", "coins", "refresh", "layers"] as const;
const appGlyphs = ["wallet", "clock", "sparkle", "document"] as const;

function HeroArt() {
  return (
    <PromoStage id="sw-hero" label="Sample Pipze scratch card revealing $25 trading credit, with card drops at 8 AM and 8 PM" className="w-full">
      <Sparkles />
      <ScratchTicket id="sw-hero-card" value="$25" className="mx-auto max-w-sm rotate-2" />
      <ul className="mt-6 grid grid-cols-2 gap-3">
        {scratchWindows.map((w) => (
          <li key={w.time} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
            <Glyph name={w.time.includes("AM") ? "sparkle" : "moon"} className="size-5 shrink-0 text-gold-400" />
            <span>
              <span className="block font-display font-bold tabular-nums">{w.time}</span>
              <span className="block text-xs text-white/60">{w.zone}</span>
            </span>
          </li>
        ))}
      </ul>
    </PromoStage>
  );
}

function RewardsScreen() {
  return (
    <div className="flex flex-col gap-3 text-[#1c0b3a]">
      <p className="font-display text-sm font-bold">My Rewards</p>
      <div className="rounded-2xl bg-[linear-gradient(150deg,#4a1d80,#2a1260)] p-3 text-white">
        <p className="text-[10px] text-white/60">ScratchCard Account {scratchAppPreview.account}</p>
        <dl className="mt-2 grid grid-cols-3 gap-1 text-center">
          {scratchAppPreview.balances.map((b) => (
            <div key={b.label}>
              <dt className="text-[9px] text-white/60">{b.label}</dt>
              <dd className="font-display text-xs font-bold tabular-nums">{b.value}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-2 block rounded-lg bg-gold-400 py-1.5 text-center text-[11px] font-bold text-brand-950">Trade Now</span>
      </div>
      <p className="text-[11px] font-bold">Scratch Cards</p>
      <div className="grid grid-cols-2 gap-2">
        <div className="grid aspect-square place-items-center rounded-xl bg-[#efe6fa] p-2 text-center">
          <Glyph name="lock" className="size-5 text-[#5f259e]" />
          <span className="text-[9px] font-semibold text-[#5f259e]">{scratchAppPreview.countdown}</span>
        </div>
        <div className="grid aspect-square place-items-center rounded-xl bg-[linear-gradient(135deg,#ffe27a,#fdce2a,#e0a800)] p-2 text-center text-[10px] font-bold text-brand-950">
          Tap to Scratch
        </div>
      </div>
      <p className="text-[11px] font-bold">History</p>
      <ul className="grid gap-1.5">
        {scratchAppPreview.history.map((h) => (
          <li key={h.expires} className="flex items-center justify-between rounded-lg bg-[#f6f2fd] px-2 py-1.5">
            <span>
              <span className="block text-[10px] font-semibold">Reward unlocked</span>
              <span className="block text-[9px] text-[#574d6b]">{h.expires}</span>
            </span>
            <span className="font-display text-xs font-bold text-[#5f259e] tabular-nums">{h.value}</span>
          </li>
        ))}
      </ul>
      <p className="text-center text-[8px] font-semibold tracking-wider text-[#574d6b] uppercase">Illustrative — your figures will differ</p>
    </div>
  );
}

export default function ScratchAndWinPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, promoCrumb, { label: "Scratch & Win" }]}
          eyebrow={scratchHero.eyebrow}
          title={
            <>
              Scratch a card. <span>Trade the credit.</span>
            </>
          }
          text={
            <>
              {scratchHero.text}
              <span className="mt-3 block text-sm text-white/50">{scratchHero.note}</span>
            </>
          }
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Open account &amp; scratch
              </ButtonLink>
              <ButtonLink href="#conditions" variant="outline" size="lg">
                Read the conditions
              </ButtonLink>
            </>
          }
          aside={<HeroArt />}
        />

        <ScratchWin />

        <Section tone="light">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <SectionHeading
              eyebrow="Two Windows a Day"
              title={
                <>
                  Miss the window, <span>miss the card</span>
                </>
              }
              text={scratchWindowsNote}
            />
            <ul className="grid gap-5 sm:grid-cols-2">
              {scratchWindows.map((w, i) => (
                <li key={w.time}>
                  <Reveal delay={i * 100} className="h-full">
                    <div className="relative isolate h-full overflow-hidden rounded-[1.75rem] bg-[linear-gradient(150deg,#4a1d80_0%,#3a1d70_55%,#2a1260_100%)] p-7 text-white">
                      <Ribbons id={`sw-window-${i}`} tone="dark" className="inset-0 h-full w-full" />
                      <Glyph name={i === 0 ? "sparkle" : "moon"} strokeWidth={1.2} className="pointer-events-none absolute -right-6 -bottom-6 -z-10 size-36 text-white/[0.08]" />
                      <GlyphTile name="clock" tone="dark" size="sm" />
                      <p className="mt-6 font-display text-4xl font-extrabold text-gold-400 tabular-nums">{w.time}</p>
                      <p className="mt-1 text-sm font-semibold text-white/80">{w.zone}</p>
                      <p className="mt-4 text-sm text-white/70">{w.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="center"
            eyebrow="What's on the Cards"
            title={
              <>
                Every scratch is a <span>real credit</span>
              </>
            }
            text={scratchCopy.tiers}
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {scratchTiers.map((t, i) => (
              <li key={t.label}>
                <Reveal delay={i * 80}>
                  <Voucher amount={t.value} label={t.label} sub="Trading credit" className={i % 2 ? "rotate-1" : "-rotate-1"} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="light" id="conditions" className="scroll-mt-20">
          <SectionHeading
            eyebrow="Before You Start"
            title={
              <>
                The conditions, <span>up front</span>
              </>
            }
            text={scratchCopy.conditions}
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {scratchConditions.map((c, i) => (
              <li key={c.title}>
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <div className="h-full rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-display text-3xl font-extrabold text-brand-700">{c.value}</p>
                      <GlyphTile name={conditionGlyphs[i]} size="sm" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-ink">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="muted">
          <SectionHeading
            align="center"
            eyebrow="Step by Step"
            title={
              <>
                From sign-up to <span>withdrawal</span>
              </>
            }
          />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {scratchSteps.map((s, i) => {
              const last = i === scratchSteps.length - 1;
              return (
                <li key={s.title}>
                  <Reveal delay={(i % 4) * 70} className="h-full">
                    <div className={`flex h-full gap-4 rounded-2xl p-5 ${last ? "bg-gold-400 text-brand-950" : "bg-white ring-1 ring-brand-300/40"}`}>
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-950 font-display text-sm font-bold text-gold-400 tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className={`font-display font-bold ${last ? "" : "text-ink"}`}>{s.title}</h3>
                        <p className={`mt-1 text-sm leading-relaxed ${last ? "text-brand-900/80" : "text-muted"}`}>{s.text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Inside the App"
                title={
                  <>
                    Your cards live in <span>My Rewards</span>
                  </>
                }
                text={scratchCopy.app}
              />
              <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                {scratchApp.map((a, i) => (
                  <li key={a.title} className="flex gap-4">
                    <GlyphTile name={appGlyphs[i]} tone="dark" size="sm" />
                    <div>
                      <h3 className="font-display font-bold text-white">{a.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/70">{a.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={links.pipproApp} target="_blank" rel="noopener noreferrer" aria-label="Get it on Google Play">
                  <Image src="/images/platform/mt5-broker/google-play.png" alt="" width={162} height={48} className="h-12 w-auto" />
                </a>
                <a href={pipzeAppStoreUrl} target="_blank" rel="noopener noreferrer" aria-label="Download on the App Store">
                  <Image src="/images/app-store.png" alt="" width={162} height={48} className="h-12 w-auto" />
                </a>
              </div>
            </div>
            <Reveal variant="right" className="relative isolate mx-auto w-full max-w-xs">
              <Ribbons id="sw-app" tone="dark" className="-inset-16 h-[calc(100%+8rem)] w-[calc(100%+8rem)]" />
              <div role="img" aria-label="Preview of the My Rewards screen in the Pipze app: ScratchCard account, a locked card with a countdown, a card ready to scratch, and reward history">
                <PhoneMock tilt>
                  <RewardsScreen />
                </PhoneMock>
              </div>
            </Reveal>
          </div>
        </Section>

        <Section tone="light">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Questions"
                title={
                  <>
                    Scratch &amp; Win, <span>answered</span>
                  </>
                }
                text={scratchCopy.faq}
              />
              <ButtonLink href={promoRoutes.scratchTerms} variant="outline-light" size="sm" className="mt-6">
                Scratch &amp; Win Terms
              </ButtonLink>
            </div>
            <Faq items={scratchFaqs} />
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
