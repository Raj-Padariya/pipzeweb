import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/inner/PageHero";
import { SecurityScanPanel } from "@/components/inner/SecurityScanPanel";
import { Chip, ScenePanel, ShieldScene, Tile, purpleFill, type GlyphName } from "@/components/inner/FundingFeesArt";
import { Glyph } from "@/components/art/Art";
import { StartTrading } from "@/components/home/StartTrading";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { links } from "@/content/site";
import { accountLayers, fundsSecurityIntro, secureTransfers, securityLayers, transactionLayers, type SecurityLayer } from "@/content/funding-funds-security";

export const metadata: Metadata = {
  title: "Funds Security | Pipze",
  description: "Segregated accounts, SSL encryption, account verification, secure withdrawal rules, 3D Secure and 24/7 monitoring.",
};

const whiteCard = "w-full rounded-[1.25rem] bg-white p-4 text-brand-900 shadow-[0_24px_40px_-20px_rgb(20_6_40/0.7)]";

function Vault({ label, glyph, highlight }: { label: string; glyph: GlyphName; highlight?: boolean }) {
  return (
    <div className={`flex flex-1 flex-col items-center gap-3 rounded-[1.25rem] p-4 ${highlight ? "bg-gold-400 text-brand-950" : "bg-white/10 text-white ring-1 ring-white/20"}`}>
      <Glyph name={glyph} className="size-10" strokeWidth={1.6} />
      <span className="text-xs font-bold">{label}</span>
    </div>
  );
}

// One illustration per protection layer, keyed by the layer id.
const layerScenes: Record<string, { glyph: GlyphName; tone?: "gold"; art: ReactNode }> = {
  "segregated-accounts": {
    glyph: "layers",
    art: (
      <div className="flex w-full max-w-xs items-stretch gap-3">
        <Vault label="Client funds" glyph="wallet" highlight />
        <span className="w-0.5 rounded-full bg-gradient-to-b from-transparent via-white/70 to-transparent" />
        <Vault label="Company funds" glyph="building" />
      </div>
    ),
  },
  "ssl-protected": {
    glyph: "lock",
    art: (
      <div className="flex w-full max-w-xs flex-col items-center gap-4">
        <div className={whiteCard}>
          <div className="flex items-center gap-2 rounded-full bg-surface-muted px-3 py-2 text-xs font-semibold">
            <Glyph name="lock" className="size-3.5 text-brand-700" strokeWidth={2.2} />
            https://
            <span className="h-1.5 flex-1 rounded-full bg-brand-300/60" />
          </div>
          <div className="mt-4 flex items-center gap-3">
            <Tile glyph="user" />
            <div className="flex-1 space-y-2">
              <span className="block h-2 w-3/4 rounded-full bg-brand-300/60" />
              <span className="block h-2 w-1/2 rounded-full bg-brand-300/40" />
            </div>
          </div>
        </div>
        <Chip glyph="lock">SSL encrypted</Chip>
      </div>
    ),
  },
  "account-verification": {
    glyph: "user",
    tone: "gold",
    art: (
      <div className="flex w-full max-w-xs flex-col gap-3">
        {[
          { label: "Personal ID", glyph: "user" as const },
          { label: "Address proof", glyph: "document" as const },
        ].map((doc) => (
          <div key={doc.label} className={`flex items-center gap-3 ${whiteCard}`}>
            <Tile glyph={doc.glyph} size="sm" />
            <span className="flex-1 text-sm font-semibold">{doc.label}</span>
            <span className="grid size-6 place-items-center rounded-full bg-brand-700 text-white">
              <Glyph name="check" className="size-3.5" strokeWidth={2.4} />
            </span>
          </div>
        ))}
        <Chip glyph="shield" className="self-center">Verified</Chip>
      </div>
    ),
  },
  "secure-withdrawal-rules": {
    glyph: "wallet",
    art: (
      <div className="flex w-full max-w-xs flex-col items-center gap-3">
        <Chip glyph="document">Email confirmation</Chip>
        <span className="h-6 w-px bg-white/50" />
        <div className={`flex items-center justify-between ${whiteCard}`}>
          <span className="flex flex-col items-center gap-1 text-[11px] font-bold">
            <Tile glyph="arrowDown" size="sm" />
            Deposit
          </span>
          <span className="mx-2 h-px flex-1 border-t-2 border-dashed border-brand-300" />
          <span className="grid size-10 place-items-center rounded-full bg-gold-400 text-brand-950">
            <Glyph name="card" className="size-5" />
          </span>
          <span className="mx-2 h-px flex-1 border-t-2 border-dashed border-brand-300" />
          <span className="flex flex-col items-center gap-1 text-[11px] font-bold">
            <Tile glyph="arrowUp" size="sm" />
            Withdraw
          </span>
        </div>
        <Chip glyph="check">Same payment details</Chip>
      </div>
    ),
  },
  "3d-secure": {
    glyph: "card",
    tone: "gold",
    art: (
      <div className="relative w-full max-w-xs">
        <div className={`aspect-[1.6] w-full rounded-[1.25rem] p-5 text-white shadow-[0_30px_50px_-22px_rgb(20_6_40/0.8)] ${purpleFill}`}>
          <div className="flex items-start justify-between">
            <span className="h-7 w-10 rounded-md bg-gold-400/90" />
            <span className="rounded-lg bg-white px-2 py-1">
              <Image src="/images/award-5.webp" alt="" width={56} height={56} className="h-5 w-auto" />
            </span>
          </div>
          <p className="mt-6 text-sm font-semibold tracking-[0.3em] text-white/80">•••• •••• ••••</p>
        </div>
        <Chip glyph="shield" className="absolute -bottom-4 left-1/2 -translate-x-1/2">3D Secure</Chip>
      </div>
    ),
  },
  "advanced-protection": {
    glyph: "signal",
    art: (
      <div className="flex w-full max-w-xs flex-col items-center gap-4">
        <div className={whiteCard}>
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-1.5">
              <span className="size-2 animate-pulse rounded-full bg-up motion-reduce:animate-none" />
              Monitoring
            </span>
            <span className="text-brand-700">24/7</span>
          </div>
          <svg viewBox="0 0 200 60" className="mt-3 h-14 w-full text-brand-600" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M0 34h40l10-20 14 40 12-30 8 10h40l10-18 12 30 8-12h46" />
          </svg>
        </div>
        <div className="flex gap-2">
          <Chip glyph="headset">Security engineers</Chip>
          <Chip glyph="shield">Protected</Chip>
        </div>
      </div>
    ),
  },
};

function LayerRows({ layers, startIndex }: { layers: SecurityLayer[]; startIndex: number }) {
  return (
    <div className="space-y-20 lg:space-y-24">
      {layers.map((layer, i) => {
        const imageFirst = i % 2 === 1;
        const scene = layerScenes[layer.id];
        return (
          <article key={layer.id} id={layer.id} className="grid scroll-mt-28 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal variant={imageFirst ? "left" : "right"} className={`relative mx-auto w-full max-w-md ${imageFirst ? "" : "lg:order-2"}`}>
              <ScenePanel id={`fs-${layer.id}`} glyph={scene.glyph} tone={scene.tone} className="aspect-[1.1] w-full">
                {scene.art}
              </ScenePanel>
            </Reveal>
            <Reveal>
              <p className="inline-flex rounded-full bg-gold-400 px-3 py-1 text-xs font-bold tracking-[0.12em] text-brand-950 uppercase">
                Layer {String(startIndex + i + 1).padStart(2, "0")} / 06
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">{layer.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-muted">{layer.text}</p>
              <div className="mt-8">
                <ButtonLink href={links.register} size="lg">
                  Deposit Funds
                </ButtonLink>
              </div>
            </Reveal>
          </article>
        );
      })}
    </div>
  );
}

export default function FundsSecurityPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Funding" }, { label: "Funds Security" }]}
          eyebrow="Trading Support"
          title={
            <>
              Funds <span>security</span>
            </>
          }
          text={fundsSecurityIntro}
          actions={
            <>
              <ButtonLink href={links.register} size="lg">
                Deposit Funds
              </ButtonLink>
              <ButtonLink href="#segregated-accounts" variant="outline" size="lg">
                How we protect you
              </ButtonLink>
            </>
          }
          aside={<SecurityScanPanel />}
        />

        <Section tone="light">
          <LayerRows layers={accountLayers} startIndex={0} />
        </Section>

        <Section tone="dark" glow="top">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center">
            <div>
              <SectionHeading
                align="left"
                eyebrow={secureTransfers.eyebrow}
                title={
                  <>
                    Secure Deposits & Withdrawals <span>with Pipze</span>
                  </>
                }
              />
              <p className="mt-6 font-display text-xl font-bold text-accent">{secureTransfers.tagline}</p>
              <Reveal className="mt-5 space-y-4 text-base leading-relaxed text-muted">
                {secureTransfers.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Reveal>
            </div>
            <Reveal variant="right">
              <ShieldScene id="fs-transfers" items={securityLayers.map((l) => l.short)} className="min-h-[24rem] ring-1 ring-white/10" />
            </Reveal>
          </div>
        </Section>

        <Section tone="light">
          <LayerRows layers={transactionLayers} startIndex={accountLayers.length} />
        </Section>

        <StartTrading />
      </main>
      <Footer />
    </>
  );
}
