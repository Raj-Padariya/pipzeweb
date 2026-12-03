import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { PartnerStatsBand } from "@/components/partner/PartnerSections";
import { IconTile, Line, ScenePanel, darkCard, goldBadge, lightCard, type IconName } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { ibEbook, partnerContact, partnerPaths } from "@/content/partner-extra";

export const metadata: Metadata = {
  title: "Introducing Broker e-Book | Pipze",
  description: ibEbook.heroText,
};

const requestHref = `${partnerContact.emailHref}?subject=${encodeURIComponent("Pipze IB e-book request")}`;
const uncoverIcons: IconName[] = ["users", "currency", "megaphone"];
const peekIcons: IconName[] = ["award", "signals", "layers"];

/** Hero aside: the IB e-book cover with its three chapters. */
function EbookCoverCard() {
  return (
    <ScenePanel id="ib-ebook">
      <div className="flex items-end gap-5">
        <div className="relative flex aspect-[3/4] w-40 shrink-0 -rotate-3 flex-col justify-between overflow-hidden rounded-l-md rounded-r-2xl bg-gold-400 p-4 text-brand-950 shadow-[0_30px_50px_-20px_rgb(20_6_40/0.9)]">
          <span className="absolute inset-y-0 left-0 w-2.5 bg-brand-950/20" />
          <PipzeMark ring className="size-9" />
          <div>
            <p className="text-[10px] font-bold tracking-[0.16em] uppercase opacity-70">Free e-book</p>
            <p className="mt-1 font-display text-base leading-tight font-bold">Become an Introducing Broker</p>
          </div>
        </div>
        <div className="relative -ml-14 flex aspect-[3/4] w-32 rotate-3 flex-col justify-end overflow-hidden rounded-l-md rounded-r-2xl bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] p-4 shadow-[0_30px_50px_-20px_rgb(20_6_40/0.9)] ring-1 ring-white/20">
          <span className="block h-2 w-3/4 rounded-full bg-white/40" />
          <span className="mt-1.5 block h-2 w-1/2 rounded-full bg-white/25" />
        </div>
      </div>
      <ol className="mt-8 space-y-2.5">
        {ibEbook.uncover.map((item, i) => (
          <li key={item.title} className="flex items-center gap-4 rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/10">
            <span className={`size-8 text-xs ${goldBadge}`}>{String(i + 1).padStart(2, "0")}</span>
            <span className="text-sm font-semibold text-white">{item.title}</span>
          </li>
        ))}
      </ol>
    </ScenePanel>
  );
}

export default function PartnerEbookPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Partner Program", href: "/forex-partner-program/overview" }, { label: "IB e-Book" }]}
          eyebrow="Free IB e-Book"
          title={
            <>
              Become an Introducing Broker <span>(IB) today</span>
            </>
          }
          text={ibEbook.heroText}
          actions={
            <>
              <ButtonLink href={requestHref} size="lg">
                Request the e-book
              </ButtonLink>
              <ButtonLink href={partnerPaths.ib} variant="outline" size="lg">
                IB Program
              </ButtonLink>
            </>
          }
          aside={<EbookCoverCard />}
        />

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="Inside the e-book"
            title={
              <>
                You&apos;re one step closer to becoming an <span>Introducing Broker</span>
              </>
            }
            text="What you'll uncover in our IB e-book:"
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {ibEbook.uncover.map((item, i) => (
              <Reveal key={item.title} delay={i * 90} className={`group relative isolate flex flex-col overflow-hidden p-7 ${lightCard}`}>
                <Line
                  name={uncoverIcons[i]}
                  strokeWidth={1.6}
                  className="pointer-events-none absolute -top-3 -right-3 -z-10 size-32 text-brand-500/[0.08] transition duration-500 group-hover:-rotate-6"
                />
                <div className="flex items-center justify-between">
                  <IconTile name={uncoverIcons[i]} />
                  <span className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">Chapter {i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <PartnerStatsBand />

        <Section tone="light">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <div className="flex flex-col items-start">
              <SectionHeading
                align="left"
                eyebrow="Why Download the Pipze IB e-Book"
                title={
                  <>
                    A sneak peek of <span>what to expect</span>
                  </>
                }
                text={ibEbook.closing}
              />
              <ButtonLink href={requestHref} size="lg" className="mt-8">
                Download Now
              </ButtonLink>
            </div>
            <ul className="space-y-3">
              {ibEbook.sneakPeek.map((point, i) => (
                <li key={point}>
                  <Reveal delay={i * 70} className={`group flex items-center gap-5 p-5 ${darkCard}`}>
                    <Ribbons id={`ebook-peek-${i}`} tone="dark" className="inset-0 h-full w-full" />
                    <IconTile name={peekIcons[i]} tone="dark" />
                    <span className="font-display text-lg font-bold text-white">{point}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
