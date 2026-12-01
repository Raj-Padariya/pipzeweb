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
import { WhySwitchBand } from "@/components/partner/PartnerSections";
import { links } from "@/content/site";
import { funnelSupport, marketingAssets, marketingInsights, partnerLive } from "@/content/partner";

export const metadata: Metadata = {
  title: "Marketing Support | Pipze Partner Program",
  description: "Banners, landing pages, brand assets and campaign guidance for Pipze affiliates and IBs.",
};

const assetIcons: Record<(typeof marketingAssets)[number]["key"], ReactNode> = {
  banners: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 15 5-4 4 3 3-2 6 4" />
      <circle cx="15.5" cy="9" r="1.5" />
    </>
  ),
  landing: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 8h18M7 12h6M7 15.5h10" />
    </>
  ),
  brand: (
    <>
      <path d="m12 3 2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.6 6.7 19.5l1.1-6L3.4 9.3l6-.8L12 3Z" />
    </>
  ),
};

function MarketingKitCard() {
  return (
    <div className="rounded-[28px] border border-line bg-white p-7 shadow-xl shadow-black/20">
      <p className="text-xs font-bold tracking-[0.16em] text-brand-700 uppercase">Partner marketing kit</p>
      <ul className="mt-5 space-y-3">
        {marketingAssets.map((asset) => (
          <li key={asset.key} className="flex items-center gap-4 rounded-2xl bg-surface-muted p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-700 text-white">
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="size-5">
                {assetIcons[asset.key]}
              </svg>
            </span>
            <span className="text-sm font-semibold text-ink">{asset.title}</span>
          </li>
        ))}
      </ul>
    </div>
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
              <Reveal key={asset.key} delay={i * 90} className="group flex flex-col rounded-[28px] border border-line bg-white p-7 transition hover:-translate-y-1 hover:border-brand-700/30">
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-700/10 text-brand-700 transition group-hover:bg-gold-300">
                  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="size-7">
                    {assetIcons[asset.key]}
                  </svg>
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-ink">{asset.title}</h3>
                <p className="mt-2 text-sm text-muted">{asset.intro}</p>
                <ul className="mt-5 space-y-2.5">
                  {asset.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-400" />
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
              <Reveal key={item.title} delay={i * 70} className={`rounded-[24px] border border-line p-6 ${i === 0 ? "bg-brand-700 text-white sm:col-span-2 lg:col-span-1" : "bg-white"}`}>
                <h3 className={`font-display text-lg font-bold ${i === 0 ? "text-white" : "text-ink"}`}>{item.title}</h3>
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
                <Reveal delay={i * 80} className="band-card flex h-full flex-col rounded-[24px] p-6">
                  <time className="text-xs font-semibold tracking-wider text-accent uppercase">{insight.date}</time>
                  <h3 className="mt-3 font-display text-lg leading-snug font-bold text-ink">{insight.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{insight.text}</p>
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
