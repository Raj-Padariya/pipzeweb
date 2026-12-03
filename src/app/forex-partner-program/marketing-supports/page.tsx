import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhySwitchBand } from "@/components/partner/PartnerSections";
import { IconTile, Line, ScenePanel, darkCard, goldBadge, lightCard, type IconName } from "@/components/academy/AcademyArt";
import { Ribbons } from "@/components/home5/Platforms";
import { PipzeMark } from "@/components/ui/PipzeMark";
import { links } from "@/content/site";
import { funnelSupport, marketingAssets, marketingInsights, partnerLive } from "@/content/partner";

export const metadata: Metadata = {
  title: "Marketing Support | Pipze Partner Program",
  description: "Banners, landing pages, brand assets and campaign guidance for Pipze affiliates and IBs.",
};

// Matches funnelSupport order: content, social, paid ads, promo materials.
const funnelIcons: IconName[] = ["document", "users", "signals", "megaphone"];

/** Hero aside: a banner mock-up and landing-page frame over the three kit items. */
function MarketingKitCard() {
  return (
    <ScenePanel id="marketing-kit" decorative={false}>
      <div aria-hidden className="relative h-40">
        <div className="absolute inset-y-0 right-0 w-3/5 rotate-3 rounded-[1.25rem] bg-white p-3 shadow-[0_24px_40px_-20px_rgb(20_6_40/0.8)]">
          <div className="flex gap-1">
            <span className="size-1.5 rounded-full bg-brand-950/20" />
            <span className="size-1.5 rounded-full bg-brand-950/20" />
            <span className="size-1.5 rounded-full bg-brand-950/20" />
          </div>
          <span className="mt-3 block h-14 rounded-lg bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)]" />
          <span className="mt-2 block h-2 w-3/4 rounded-full bg-brand-950/10" />
          <span className="mt-1.5 block h-2 w-1/2 rounded-full bg-brand-950/10" />
          <span className="mt-2 block h-4 w-14 rounded-full bg-gold-400" />
        </div>
        <div className="absolute top-4 left-0 flex w-1/2 -rotate-6 flex-col justify-between overflow-hidden rounded-[1.25rem] bg-gold-400 p-4 text-brand-950 shadow-[0_24px_40px_-16px_rgb(201_143_0/0.7)]">
          <PipzeMark className="size-8" />
          <span className="mt-6 block h-2.5 w-4/5 rounded-full bg-brand-950/80" />
          <span className="mt-1.5 block h-2 w-1/2 rounded-full bg-brand-950/30" />
        </div>
      </div>
      <p className="mt-6 text-xs font-bold tracking-[0.16em] text-gold-400 uppercase">Partner marketing kit</p>
      <ul className="mt-4 space-y-2.5">
        {marketingAssets.map((asset) => (
          <li key={asset.key} className="flex items-center gap-4 rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/10">
            <IconTile name={asset.key} size="sm" tone="dark" />
            <span className="text-sm font-semibold text-white">{asset.title}</span>
          </li>
        ))}
      </ul>
    </ScenePanel>
  );
}

export default function MarketingSupportPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Partner Program", href: "/forex-partner-program/pipze-overview" }, { label: "Marketing Support" }]}
          eyebrow="Marketing Support"
          title={
            <>
              Exclusive tools & <span>campaign support</span>
            </>
          }
          text="Maximise your success as a Pipze affiliate with powerful tools, conversion-optimised assets, and expert marketing guidance — all designed to help you drive traffic and increase conversions."
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Become an Affiliate
              </ButtonLink>
              <ButtonLink href="#assets" variant="outline" size="lg">
                See the toolkit
              </ButtonLink>
            </>
          }
          aside={<MarketingKitCard />}
        />

        <Section tone="light" id="assets" className="scroll-mt-20">
          <SectionHeading
            align="left"
            eyebrow="Marketing Assets"
            title={
              <>
                Launch fast, <span>perform better</span>
              </>
            }
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {marketingAssets.map((asset, i) => (
              <Reveal key={asset.key} delay={i * 90} className={`group relative isolate flex flex-col overflow-hidden p-7 ${lightCard}`}>
                <Line name={asset.key} strokeWidth={1.6} className="pointer-events-none absolute -top-3 -right-3 -z-10 size-32 text-brand-500/[0.08] transition duration-500 group-hover:-rotate-6 group-hover:text-brand-500/[0.14]" />
                <IconTile name={asset.key} />
                <h3 className="mt-6 font-display text-2xl font-bold text-ink">{asset.title}</h3>
                <p className="mt-2 text-sm text-muted">{asset.intro}</p>
                <ul className="mt-5 space-y-2.5">
                  {asset.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink">
                      <span aria-hidden className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-400 text-brand-950">
                        <Line name="check" strokeWidth={3} className="size-3" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Section>

        <WhySwitchBand />

        <Section tone="light">
          <SectionHeading
            align="left"
            eyebrow="Full-Funnel Affiliate Marketing Support"
            title={
              <>
                Tools used <span>strategically</span>
              </>
            }
            text="At Pipze, we don't just give you tools — we help you use them strategically to grow your campaigns."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {funnelSupport.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 70}
                className={`group relative isolate overflow-hidden p-6 ${
                  i === 0
                    ? "rounded-[1.75rem] bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] text-white transition duration-300 hover:-translate-y-1 sm:col-span-2 lg:col-span-1"
                    : lightCard
                }`}
              >
                {i === 0 && <Ribbons id="funnel-content" tone="dark" className="inset-0 h-full w-full" />}
                <IconTile name={funnelIcons[i]} tone={i === 0 ? "dark" : "light"} />
                <h3 className={`mt-6 font-display text-lg font-bold ${i === 0 ? "text-white" : "text-ink"}`}>{item.title}</h3>
                {item.text && <p className="mt-2 text-sm leading-relaxed text-white/80">{item.text}</p>}
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="dark" glow="top">
          <SectionHeading
            align="left"
            eyebrow="Latest Affiliate Marketing Insights"
            title={
              <>
                Marketing <span>tips</span>
              </>
            }
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {marketingInsights.map((insight, i) => (
              <li key={insight.title}>
                <Reveal delay={i * 80} className={`group flex h-full flex-col p-6 ${darkCard}`}>
                  <Ribbons id={`insight-${i}`} tone="dark" className="inset-0 h-full w-full" />
                  <div className="flex items-center justify-between gap-3">
                    <span aria-hidden className={`size-10 text-sm ${goldBadge}`}>{String(i + 1).padStart(2, "0")}</span>
                    <time className="text-xs font-semibold tracking-wider text-gold-400 uppercase">{insight.date}</time>
                  </div>
                  <h3 className="mt-5 font-display text-lg leading-snug font-bold text-white">{insight.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{insight.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="light">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
            <SectionHeading
              align="left"
              eyebrow="Have a Question?"
              title={
                <>
                  Get in <span>touch</span>
                </>
              }
              text="Talk to our partner team about campaigns, assets or co-branded materials."
            />
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href={partnerLive.marketingContact} size="lg">
                Contact the Partner Team
              </ButtonLink>
              <ButtonLink href={links.whatsapp} variant="outline" size="lg">
                WhatsApp
              </ButtonLink>
            </div>
          </div>
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
