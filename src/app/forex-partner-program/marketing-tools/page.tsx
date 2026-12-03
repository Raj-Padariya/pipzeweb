import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { Faq } from "@/components/inner/Faq";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { IconTile, Line, ScenePanel, darkCard, goldBadge, lightCard, type IconName } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { links } from "@/content/site";
import { marketingInsights } from "@/content/partner";
import { marketingTools, partnerFaqs, partnerPaths } from "@/content/partner-extra";

export const metadata: Metadata = {
  title: "Affiliate Marketing Tools | Pipze",
  description: marketingTools.heroText,
};

// Matches marketingTools.support order.
const supportIcons: IconName[] = ["document", "users", "signals", "megaphone"];

/** Hero aside: a CellXpert-style creative library — banner sizes, a landing page and brand kit. */
function CreativeLibraryCard() {
  return (
    <ScenePanel id="marketing-tools">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold tracking-[0.18em] text-gold-400 uppercase">Creative library</span>
        <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold ring-1 ring-white/15">CellXpert · IB Portal</span>
      </div>
      <div className="mt-5 grid grid-cols-[1fr_0.45fr] gap-3">
        <div className="space-y-3">
          <div className="flex h-16 items-center justify-between rounded-xl bg-gold-400 px-4 text-brand-950">
            <PipzeMark className="size-8" />
            <span className="h-2.5 w-24 rounded-full bg-brand-950/70" />
            <span className="rounded-full bg-brand-950 px-2.5 py-1 text-[10px] font-bold text-gold-400">728×90</span>
          </div>
          <div className="rounded-xl bg-white p-3 text-brand-950">
            <div className="flex gap-1">
              <span className="size-1.5 rounded-full bg-brand-950/20" />
              <span className="size-1.5 rounded-full bg-brand-950/20" />
              <span className="size-1.5 rounded-full bg-brand-950/20" />
            </div>
            <span className="mt-2 block h-12 rounded-lg bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)]" />
            <span className="mt-2 block h-2 w-3/4 rounded-full bg-brand-950/10" />
            <span className="mt-2 block h-4 w-16 rounded-full bg-gold-400" />
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-xl bg-[linear-gradient(180deg,#9a5fd6,#4a1d80)] p-3 ring-1 ring-white/20">
          <PipzeMark ring className="size-8 text-gold-400" />
          <span className="block h-2 w-full rounded-full bg-white/40" />
          <span className="block h-2 w-2/3 rounded-full bg-white/25" />
          <span className="rounded-full bg-white/15 px-1.5 py-0.5 text-center text-[10px] font-bold">160×600</span>
        </div>
      </div>
      <ul className="mt-5 grid grid-cols-3 gap-2">
        {marketingTools.tools.map((tool) => (
          <li key={tool.key} className="flex flex-col items-center gap-2 rounded-2xl bg-white/[0.07] p-3 text-center ring-1 ring-white/10">
            <IconTile name={tool.key} size="sm" tone="dark" />
            <span className="text-xs font-semibold">{tool.title}</span>
          </li>
        ))}
      </ul>
    </ScenePanel>
  );
}

export default function MarketingToolsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Partner Program", href: "/forex-partner-program/overview" }, { label: "Marketing Tools" }]}
          eyebrow="Affiliate Marketing Support"
          title={
            <>
              Forex affiliate <span>marketing tools</span>
            </>
          }
          text={marketingTools.heroText}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Become an Affiliate
              </ButtonLink>
              <ButtonLink href="#tools" variant="outline" size="lg">
                Explore the tools
              </ButtonLink>
            </>
          }
          aside={<CreativeLibraryCard />}
        />

        <Section tone="light" id="tools" className="scroll-mt-20">
          <SectionHeading
            align="left"
            eyebrow="Forex Affiliate Marketing Tools"
            title={
              <>
                Top-converting <span>creative assets</span>
              </>
            }
            text={marketingTools.intro.join(" ")}
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {marketingTools.tools.map((tool, i) => (
              <Reveal key={tool.key} delay={i * 90} className={`group relative isolate flex flex-col overflow-hidden p-7 ${lightCard}`}>
                <Line
                  name={tool.key}
                  strokeWidth={1.6}
                  className="pointer-events-none absolute -top-3 -right-3 -z-10 size-32 text-brand-500/[0.08] transition duration-500 group-hover:-rotate-6 group-hover:text-brand-500/[0.14]"
                />
                <div className="flex items-center justify-between">
                  <IconTile name={tool.key} />
                  <span aria-hidden className={`size-9 text-sm ${goldBadge}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-ink">{tool.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{tool.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="left"
            eyebrow="Only Offered by Pipze"
            title={
              <>
                Affiliate <span>marketing support</span>
              </>
            }
            text={marketingTools.supportText}
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {marketingTools.support.map((item, i) => (
              <Reveal key={item} delay={i * 70} className={`group p-6 ${darkCard}`}>
                <Ribbons id={`tools-support-${i}`} tone="dark" className="inset-0 h-full w-full" />
                <IconTile name={supportIcons[i]} tone="dark" />
                <h3 className="mt-6 font-display text-lg font-bold text-white">{item}</h3>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="light">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              align="left"
              eyebrow="Latest Affiliate Marketing Tips"
              title={
                <>
                  Marketing <span>tips</span>
                </>
              }
            />
            <ButtonLink href={partnerPaths.news} variant="outline" size="lg">
              News & Events
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {marketingInsights.map((insight, i) => (
              <li key={insight.title}>
                <Reveal delay={i * 80} className={`group flex h-full flex-col p-6 ${lightCard}`}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-brand-700/10 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-brand-700 uppercase">Marketing Tips</span>
                    <time className="text-xs font-semibold text-muted">{insight.date}</time>
                  </div>
                  <h3 className="mt-5 font-display text-lg leading-snug font-bold text-ink">{insight.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{insight.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="muted" id="faq">
          <SectionHeading
            eyebrow="FAQ"
            align="center"
            title={
              <>
                Frequently Asked <span>Questions</span>
              </>
            }
          />
          <Faq items={partnerFaqs} />
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
