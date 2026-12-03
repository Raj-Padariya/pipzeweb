import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { PartnerContactBand } from "@/components/partner/PartnerExtras";
import { IconTile, Line, ScenePanel, darkCard, goldBadge, lightCard, type IconName } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { links } from "@/content/site";
import { checklist } from "@/content/partner-extra";

export const metadata: Metadata = {
  title: "Partner Checklist | Pipze",
  description: "The Pipze partner style guide: logo use, brand names, promotion messages, URLs and disclaimers.",
};

const guide: { id: string; title: string; icon: IconName }[] = [
  { id: "logo", title: "Logo", icon: "brand" },
  { id: "brand-name", title: "Brand name", icon: "terminology" },
  { id: "promotion", title: "Promotion messages", icon: "megaphone" },
  { id: "urls", title: "Creating URLs", icon: "link" },
  { id: "disclaimers", title: "Disclaimers", icon: "shield" },
];

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-2xl font-bold ${className}`}>
      <PipzeMark ring className="size-9" />
      Pipze
    </span>
  );
}

function Verdict({ ok }: { ok: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-[0.14em] uppercase ${
        ok ? "bg-gold-400 text-brand-950" : "bg-brand-950/[0.06] text-down ring-1 ring-down/30"
      }`}
    >
      {ok ? <Line name="check" strokeWidth={3} className="size-3" /> : <span aria-hidden>✕</span>}
      {ok ? "Correct" : "Incorrect"}
    </span>
  );
}

function DoDontList({ pairs }: { pairs: { right: string; wrong: string }[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {[true, false].map((ok) => (
        <div key={String(ok)} className={`p-6 ${ok ? lightCard : "rounded-[1.75rem] bg-surface-muted ring-1 ring-line"}`}>
          <Verdict ok={ok} />
          <ul className="mt-5 space-y-3">
            {pairs.map((pair) => (
              <li key={ok ? pair.right : pair.wrong} className={`flex gap-3 text-sm leading-relaxed ${ok ? "text-ink" : "text-muted line-through decoration-down/50"}`}>
                <span aria-hidden className={`mt-1.5 size-1.5 shrink-0 rounded-full ${ok ? "bg-gold-400" : "bg-down/60"}`} />
                {ok ? pair.right : pair.wrong}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function GuideBlock({ index, children }: { index: number; children: ReactNode }) {
  const item = guide[index];
  return (
    <Reveal className="grid gap-6 border-t border-line pt-10 lg:grid-cols-[minmax(0,0.35fr)_minmax(0,1fr)] lg:gap-12">
      <div id={item.id} className="flex scroll-mt-28 items-center gap-4 self-start">
        <span aria-hidden className={`size-10 text-sm ${goldBadge}`}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <h2 className="font-display text-2xl font-bold text-ink">{item.title}</h2>
      </div>
      <div>{children}</div>
    </Reveal>
  );
}

/** Hero aside: a logo tile with clear space marked, beside a crossed-out tilted copy. */
function StyleGuideCard() {
  return (
    <ScenePanel id="checklist-style">
      <div className="grid grid-cols-2 gap-3">
        <div className="relative grid aspect-square place-items-center rounded-[1.4rem] bg-white text-brand-950">
          <span className="absolute inset-5 rounded-xl border border-dashed border-brand-500/40" />
          <Wordmark className="text-xl [&>svg]:size-7" />
          <span className="absolute top-3 right-3 grid size-6 place-items-center rounded-full bg-gold-400">
            <Line name="check" strokeWidth={3} className="size-3.5" />
          </span>
        </div>
        <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[1.4rem] bg-[repeating-linear-gradient(45deg,#fdce2a_0_10px,#8547c2_10px_20px)] text-white">
          <Wordmark className="scale-x-150 -rotate-12 text-xl [&>svg]:size-7" />
          <span className="absolute top-3 right-3 grid size-6 place-items-center rounded-full bg-brand-950 text-xs font-bold text-white">✕</span>
        </div>
      </div>
      <p className="mt-6 text-xs font-bold tracking-[0.16em] text-gold-400 uppercase">Our style guide</p>
      <ul className="mt-4 grid grid-cols-2 gap-2.5">
        {guide.map((item) => (
          <li key={item.id} className="flex items-center gap-3 rounded-2xl bg-white/[0.07] p-2.5 ring-1 ring-white/10">
            <IconTile name={item.icon} size="sm" tone="dark" />
            <span className="text-sm font-semibold text-white">{item.title}</span>
          </li>
        ))}
      </ul>
    </ScenePanel>
  );
}

export default function PartnerChecklistPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Partner Program", href: "/forex-partner-program/overview" }, { label: "Checklist" }]}
          eyebrow="Introducing Broker"
          title={
            <>
              Partner <span>checklist</span>
            </>
          }
          text={checklist.heroText}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Become an IB
              </ButtonLink>
              <ButtonLink href="#logo" variant="outline" size="lg">
                Read the style guide
              </ButtonLink>
            </>
          }
          aside={<StyleGuideCard />}
        />

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="Our Style Guide"
            title={
              <>
                Promote Pipze <span>the right way</span>
              </>
            }
          />
          <nav aria-label="Style guide sections" className="mt-8 flex flex-wrap gap-2">
            {guide.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-ink ring-1 ring-brand-300/40 transition hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-brand-700"
              >
                <Line name={item.icon} className="size-4 text-brand-700" />
                {item.title}
              </a>
            ))}
          </nav>

          <div className="mt-12 space-y-12">
            <GuideBlock index={0}>
              <p className="text-base leading-relaxed text-muted">{checklist.logo}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="space-y-3">
                  <Verdict ok />
                  <div className="grid grid-cols-2 gap-3">
                    <div className="grid aspect-[4/3] place-items-center rounded-2xl bg-brand-950 text-white">
                      <Wordmark />
                    </div>
                    <div className="grid aspect-[4/3] place-items-center rounded-2xl bg-white text-brand-950 ring-1 ring-line">
                      <Wordmark />
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <Verdict ok={false} />
                  <div className="grid grid-cols-2 gap-3">
                    <div className="grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl bg-[repeating-linear-gradient(45deg,#fdce2a_0_10px,#8547c2_10px_20px)] text-white">
                      <Wordmark className="-rotate-12" />
                    </div>
                    <div className="grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl bg-surface-muted text-brand-300 ring-1 ring-line">
                      <Wordmark className="scale-x-[1.6]" />
                    </div>
                  </div>
                </div>
              </div>
            </GuideBlock>

            <GuideBlock index={1}>
              <p className="mb-6 text-base leading-relaxed text-muted">{checklist.brandName.text}</p>
              <DoDontList pairs={checklist.brandName.pairs} />
            </GuideBlock>

            <GuideBlock index={2}>
              <p className="mb-6 text-base leading-relaxed text-muted">{checklist.promotion.text}</p>
              <DoDontList pairs={checklist.promotion.pairs} />
            </GuideBlock>

            <GuideBlock index={3}>
              <div className={`flex gap-4 p-6 ${lightCard}`}>
                <IconTile name="link" size="sm" />
                <p className="text-base leading-relaxed text-muted">{checklist.urls}</p>
              </div>
            </GuideBlock>
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <div id="disclaimers" className="scroll-mt-28">
            <SectionHeading
              align="left"
              eyebrow="05 · Disclaimers"
              title={
                <>
                  Disclose your <span>independence</span>
                </>
              }
              text={checklist.disclaimers.text}
            />
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <Reveal className={`p-7 ${darkCard}`}>
              <Ribbons id="disclaimer-social" tone="dark" className="inset-0 h-full w-full" />
              <IconTile name="users" tone="dark" />
              <h3 className="mt-6 font-display text-lg font-bold text-white">For social media accounts</h3>
              <ul className="mt-4 space-y-3">
                {checklist.disclaimers.social.map((line) => (
                  <li key={line} className="rounded-2xl bg-white/[0.07] px-4 py-3 font-mono text-sm text-gold-300 ring-1 ring-white/10">
                    {line}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-white/60">…or similar.</p>
            </Reveal>
            <Reveal delay={90} className={`p-7 ${darkCard}`}>
              <Ribbons id="disclaimer-web" tone="dark" className="inset-0 h-full w-full" />
              <IconTile name="globe" tone="dark" />
              <h3 className="mt-6 font-display text-lg font-bold text-white">For websites</h3>
              <p className="mt-4 rounded-2xl bg-white/[0.07] px-4 py-3 font-mono text-sm leading-relaxed text-gold-300 ring-1 ring-white/10">
                {checklist.disclaimers.website}
              </p>
            </Reveal>
          </div>
        </Section>

        <PartnerContactBand text="Not sure whether your creative follows the guide? Our partner team will review it with you." />

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
