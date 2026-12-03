import type { ComponentProps, ReactNode } from "react";
import { ArtPanel, Glyph } from "@/components/art/Art";
import type { AccountPage, AdvantageArt } from "@/content/account-types";
import { accountTiers } from "@/content/trading-accounts";

type GlyphName = ComponentProps<typeof Glyph>["name"];

const card = "rounded-2xl bg-white text-brand-950 shadow-[0_24px_48px_-24px_rgb(20_6_40/0.55)] ring-1 ring-brand-300/40";
const label = "text-[10px] font-bold tracking-[0.16em] text-brand-700 uppercase";

function Tile({ glyph, className = "size-10 rounded-xl" }: { glyph: GlyphName; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center bg-[linear-gradient(135deg,#8547c2_0%,#5f259e_55%,#3d1766_100%)] text-gold-400 shadow-[0_12px_24px_-10px_rgb(95_37_158/0.7)] ring-1 ring-white/40 ${className}`}>
      <Glyph name={glyph} className="size-1/2" strokeWidth={2} />
    </span>
  );
}

function Chip({ glyph, children, className }: { glyph: GlyphName; children: ReactNode; className: string }) {
  return (
    <span className={`absolute z-10 flex items-center gap-2 rounded-full bg-white py-1.5 pr-3.5 pl-1.5 text-xs font-semibold whitespace-nowrap text-brand-900 shadow-[0_16px_32px_-16px_rgb(20_6_40/0.6)] ring-1 ring-brand-300/40 ${className}`}>
      <span className="grid size-6 place-items-center rounded-full bg-gold-400 text-brand-950">
        <Glyph name={glyph} className="size-3.5" strokeWidth={2.4} />
      </span>
      {children}
    </span>
  );
}

const candles = [
  [18, 30, 22, 34],
  [24, 36, 20, 40],
  [16, 28, 12, 32],
  [22, 14, 10, 26],
  [12, 20, 8, 24],
  [18, 10, 6, 22],
  [8, 14, 4, 18],
  [12, 6, 2, 16],
];

function Candles({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 96 44" className={className} preserveAspectRatio="none">
      <path d="M0 34 L12 30 L24 32 L36 22 L48 20 L60 14 L72 12 L84 6 L96 4" fill="none" stroke="rgb(253 206 42 / 0.55)" strokeWidth="1.2" />
      {candles.map(([open, close, high, low], i) => {
        const x = 6 + i * 12;
        const up = close < open;
        return (
          <g key={x} className={up ? "text-gold-400" : "text-brand-400"}>
            <path d={`M${x} ${high}V${low}`} stroke="currentColor" strokeWidth="1" />
            <rect x={x - 3} y={Math.min(open, close)} width="6" height={Math.max(2, Math.abs(open - close))} rx="1" fill="currentColor" />
          </g>
        );
      })}
    </svg>
  );
}

function SpreadsScene({ page }: { page: AccountPage }) {
  const spread = page.stats[0];
  return (
    <>
      <div className={`${card} w-full max-w-xs p-5`}>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-display text-sm font-bold">
            <Tile glyph="swap" className="size-8 rounded-lg" /> EUR/USD
          </span>
          <span className={label}>{spread.label}</span>
        </div>
        <p className="mt-4 font-display text-5xl leading-none font-bold text-brand-700">
          {spread.value}
          <span className="ml-1 text-lg text-brand-900/60">pips</span>
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2 text-center text-xs font-bold">
          <span className="rounded-xl bg-brand-700 py-2.5 text-white">Sell</span>
          <span className="rounded-xl bg-gold-400 py-2.5 text-brand-950">Buy</span>
        </div>
        <div aria-hidden className="mt-4 flex h-2 items-center gap-1">
          <span className="h-full flex-1 rounded-full bg-brand-700/80" />
          <span className="h-full w-1.5 rounded-full bg-gold-400" />
          <span className="h-full flex-1 rounded-full bg-gold-400/70" />
        </div>
      </div>
      <Chip glyph="chart" className="-top-1 right-2 sm:right-6">
        Floating spreads
      </Chip>
    </>
  );
}

function RoutingScene() {
  return (
    <div className="relative w-full max-w-sm">
      <svg aria-hidden viewBox="0 0 320 200" className="absolute inset-0 h-full w-full text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 5">
        <path d="M70 100 H140" />
        <path d="M200 100 C 230 100, 230 40, 260 40" />
        <path d="M200 100 H260" />
        <path d="M200 100 C 230 100, 230 160, 260 160" />
      </svg>
      <div className="relative grid min-h-[12.5rem] grid-cols-[auto_1fr_auto] items-center gap-4">
        <div className={`${card} grid place-items-center gap-1.5 p-3`}>
          <Tile glyph="user" />
          <span className="text-[10px] font-bold">You</span>
        </div>
        <div className={`${card} mx-auto grid place-items-center gap-1.5 px-3 py-4 text-center`}>
          <Tile glyph="layers" className="size-12 rounded-2xl" />
          <span className="text-[10px] leading-tight font-bold">
            oneZero
            <br />
            MT5 Bridge
          </span>
        </div>
        <ul className="grid gap-3">
          {["LP", "LP", "LP"].map((lp, i) => (
            <li key={i} className={`${card} flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-bold`}>
              <Glyph name="bank" className="size-4 text-brand-700" />
              {lp}
            </li>
          ))}
        </ul>
      </div>
      <Chip glyph="check" className="-bottom-4 left-1/2 -translate-x-1/2">
        No dealing desk
      </Chip>
    </div>
  );
}

function NetworkScene() {
  return (
    <div className="relative grid size-64 place-items-center">
      <svg aria-hidden viewBox="0 0 200 200" className="absolute inset-0 h-full w-full text-gold-400/70" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="100" cy="100" r="92" strokeDasharray="3 6" />
        <circle cx="100" cy="100" r="62" className="text-white/30" stroke="currentColor" />
        <path d="M30 60 L100 100 L172 52 M100 100 L150 168 M100 100 L36 150" strokeWidth="1.5" />
        {[
          [30, 60],
          [172, 52],
          [150, 168],
          [36, 150],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" fill="currentColor" className="text-gold-400" />
        ))}
      </svg>
      <span className={`${card} relative grid size-24 place-items-center rounded-[1.75rem]`}>
        <Tile glyph="globe" className="size-16 rounded-2xl" />
      </span>
      <Chip glyph="bolt" className="-top-2 -right-6">
        Equinix
      </Chip>
      <Chip glyph="signal" className="-bottom-2 -left-6">
        Fibre optic network
      </Chip>
    </div>
  );
}

function DevicesScene() {
  return (
    <div className="relative w-full max-w-sm pb-6">
      <div className="rounded-t-2xl bg-brand-950 p-2 ring-1 ring-white/20">
        <div className="rounded-lg bg-gradient-to-br from-brand-800 to-brand-950 p-3">
          <div className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-gold-400" />
            <span className="size-1.5 rounded-full bg-white/40" />
            <span className="size-1.5 rounded-full bg-white/40" />
            <span className="ml-2 h-1.5 w-16 rounded-full bg-white/20" />
          </div>
          <Candles className="mt-3 h-24 w-full" />
        </div>
      </div>
      <div aria-hidden className="-mx-3 h-3 rounded-b-xl bg-white/80" />
      <div className="absolute -right-2 bottom-0 w-24 rounded-[1.25rem] bg-brand-950 p-1.5 shadow-[0_24px_40px_-16px_rgb(20_6_40/0.7)] ring-1 ring-white/30 sm:-right-6">
        <div className="rounded-[0.9rem] bg-white p-2">
          <span aria-hidden className="mx-auto block h-1 w-6 rounded-full bg-brand-900/20" />
          {["EUR/USD", "XAU/USD", "GBP/USD"].map((pair) => (
            <span key={pair} className="mt-1.5 flex items-center justify-between text-[8px] font-bold text-brand-950">
              {pair}
              <Glyph name="arrowUp" className="size-2.5 text-brand-700" strokeWidth={2.6} />
            </span>
          ))}
          <span className="mt-2 block rounded-md bg-gold-400 py-1 text-center text-[8px] font-bold text-brand-950">Trade</span>
        </div>
      </div>
      <Chip glyph="desktop" className="-top-4 -left-2">
        Desktop · Web · Mobile
      </Chip>
    </div>
  );
}

function CommissionScene({ page }: { page: AccountPage }) {
  return (
    <>
      <div className={`${card} w-full max-w-xs overflow-hidden`}>
        <div className="flex items-center gap-3 bg-brand-700 p-4 text-white">
          <Tile glyph="document" className="size-9 rounded-lg" />
          <div>
            <p className="text-[10px] font-bold tracking-[0.16em] text-gold-400 uppercase">Account terms</p>
            <p className="font-display text-sm font-bold">{page.tab} account</p>
          </div>
        </div>
        <dl className="space-y-2.5 p-4 text-xs">
          {page.stats.map((s) => (
            <div key={s.label} className="flex items-center justify-between border-b border-dashed border-brand-300/50 pb-2.5 last:border-0 last:pb-0">
              <dt className="text-brand-900/60 capitalize">{s.label}</dt>
              <dd className="font-mono font-bold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Chip glyph="percent" className="-bottom-3 right-2 sm:right-8">
        Low commission
      </Chip>
    </>
  );
}

function TransparencyScene() {
  const rows = ["Liquidity providers", "oneZero MT5 Bridge", "Competitive prices"];
  return (
    <div className="flex w-full max-w-sm items-center gap-4">
      <span className="relative grid size-28 shrink-0 place-items-center">
        <Glyph name="shield" className="absolute inset-0 size-full text-gold-400" strokeWidth={1.2} />
        <Glyph name="check" className="size-10 text-white" strokeWidth={2.6} />
      </span>
      <ul className="grid flex-1 gap-2">
        {rows.map((row) => (
          <li key={row} className={`${card} flex items-center gap-2 px-3 py-2.5 text-xs font-semibold`}>
            <span className="grid size-5 place-items-center rounded-full bg-gold-400 text-brand-950">
              <Glyph name="check" className="size-3" strokeWidth={3} />
            </span>
            {row}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExecutionScene() {
  return (
    <>
      <div className={`${card} w-full max-w-xs p-4`}>
        <p className={label}>Orders</p>
        <ul className="mt-3 space-y-2">
          {["1 lot", "40 lots"].map((size) => (
            <li key={size} className="flex items-center justify-between rounded-xl bg-brand-700/[0.06] px-3 py-2.5 text-sm font-semibold">
              <span className="flex items-center gap-2">
                <Glyph name="target" className="size-4 text-brand-700" />
                {size}
              </span>
              <span className="flex items-center gap-1 rounded-full bg-gold-400 px-2 py-0.5 text-[10px] font-bold text-brand-950">
                <Glyph name="check" className="size-3" strokeWidth={3} /> Filled
              </span>
            </li>
          ))}
        </ul>
        <div aria-hidden className="mt-4 h-1.5 overflow-hidden rounded-full bg-brand-700/10">
          <span className="block h-full w-full rounded-full bg-gradient-to-r from-brand-700 to-gold-400" />
        </div>
      </div>
      <Chip glyph="bolt" className="-top-3 left-2 sm:left-8">
        No requotes
      </Chip>
    </>
  );
}

const markets: [GlyphName, string][] = [
  ["globe", "Forex"],
  ["building", "Shares"],
  ["oil", "Commodities"],
  ["layers", "ETFs"],
  ["document", "Bonds"],
];

function InstrumentsScene() {
  return (
    <div className="w-full max-w-sm">
      <p className="text-center font-display text-6xl leading-none font-bold text-white">
        1,000<span className="text-gold-400">+</span>
      </p>
      <p className="mt-1 text-center text-xs font-semibold tracking-[0.16em] text-white/70 uppercase">instruments</p>
      <ul className="mt-6 flex flex-wrap justify-center gap-2">
        {markets.map(([glyph, name]) => (
          <li key={name} className={`${card} flex items-center gap-2 py-1.5 pr-3 pl-1.5 text-xs font-semibold`}>
            <Tile glyph={glyph} className="size-7 rounded-lg" />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

function LotScene() {
  return (
    <>
      <div className={`${card} w-full max-w-xs p-5`}>
        <p className={label}>Volume</p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <span aria-hidden className="grid size-10 place-items-center rounded-full bg-brand-700/10 text-xl font-bold text-brand-700">−</span>
          <span className="font-mono text-4xl font-bold">0.01</span>
          <span aria-hidden className="grid size-10 place-items-center rounded-full bg-brand-700 text-xl font-bold text-white">+</span>
        </div>
        <div aria-hidden className="relative mt-5 h-2 rounded-full bg-brand-700/10">
          <span className="absolute inset-y-0 left-0 w-[6%] rounded-full bg-gold-400" />
          <span className="absolute top-1/2 left-[6%] size-4 -translate-1/2 rounded-full border-2 border-white bg-brand-700 shadow" />
        </div>
        <p className="mt-2 text-right text-[10px] font-semibold text-brand-900/60">lot</p>
      </div>
      <Chip glyph="scale" className="-top-3 right-2 sm:right-8">
        Minimum trade size
      </Chip>
    </>
  );
}

function SupportScene() {
  return (
    <>
      <div className={`${card} w-full max-w-xs p-4`}>
        <div className="flex items-center gap-3">
          <Tile glyph="headset" />
          <div>
            <p className="font-display text-sm font-bold">Pipze Support</p>
            <p className="flex items-center gap-1.5 text-[10px] font-semibold text-brand-700">
              <span className="size-1.5 rounded-full bg-gold-400" /> Online
            </p>
          </div>
        </div>
        <div aria-hidden className="mt-4 space-y-2">
          <span className="block h-7 w-3/4 rounded-2xl rounded-tl-sm bg-brand-700/10" />
          <span className="ml-auto block h-7 w-2/3 rounded-2xl rounded-tr-sm bg-brand-700" />
          <span className="block h-7 w-1/2 rounded-2xl rounded-tl-sm bg-brand-700/10" />
        </div>
      </div>
      <span className="absolute -top-3 right-4 z-10 grid size-16 place-items-center rounded-full bg-gold-400 font-display text-lg font-bold text-brand-950 shadow-[0_16px_32px_-12px_rgb(253_206_42/0.8)] sm:right-10">
        24/7
      </span>
    </>
  );
}

const methods: [GlyphName, string][] = [
  ["bank", "Bank transfer"],
  ["card", "Cards"],
  ["wallet", "E-wallets"],
];

function FundingScene({ page }: { page: AccountPage }) {
  const fees = page.stats.find((s) => s.label === "deposit fees");
  return (
    <>
      <div className={`${card} w-full max-w-xs p-4`}>
        <p className={label}>Deposit</p>
        <ul className="mt-3 space-y-2">
          {methods.map(([glyph, name], i) => (
            <li
              key={name}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold ${i === 0 ? "bg-brand-700 text-white" : "bg-brand-700/[0.06]"}`}
            >
              <Glyph name={glyph} className={`size-5 ${i === 0 ? "text-gold-400" : "text-brand-700"}`} />
              {name}
            </li>
          ))}
        </ul>
      </div>
      {fees && (
        <Chip glyph="coins" className="-bottom-3 right-2 sm:right-8">
          {fees.value} {fees.label}
        </Chip>
      )}
    </>
  );
}

function VirtualFundsScene() {
  return (
    <>
      <div className={`${card} w-full max-w-xs overflow-hidden`}>
        <div className="bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] p-5 text-white">
          <div className="flex items-center justify-between">
            <p className="text-xs text-white/70">Demo balance</p>
            <span className="rounded-full bg-gold-400 px-2 py-0.5 text-[10px] font-bold text-brand-950">Virtual</span>
          </div>
          <p className="mt-2 font-mono text-4xl font-bold text-gold-400">$100,000</p>
        </div>
        <Candles className="h-16 w-full bg-brand-950 px-3 py-2" />
      </div>
      <Chip glyph="wallet" className="-bottom-3 left-2 sm:left-8">
        Real money at risk: $0
      </Chip>
    </>
  );
}

function PracticeScene() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="rounded-2xl bg-brand-950/80 p-3 ring-1 ring-white/15">
        <Candles className="h-28 w-full" />
      </div>
      <ul className="grid grid-cols-3 gap-2">
        {(
          [
            ["laptop", "Platform"],
            ["target", "Strategy"],
            ["star", "Confidence"],
          ] as [GlyphName, string][]
        ).map(([glyph, name]) => (
          <li key={name} className={`${card} grid place-items-center gap-1.5 p-3 text-[11px] font-bold`}>
            <Tile glyph={glyph} className="size-8 rounded-lg" />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExpertsScene() {
  return (
    <>
      <div className={`${card} w-full max-w-xs p-4`}>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-display text-sm font-bold">
            <Tile glyph="refresh" className="size-8 rounded-lg" /> Expert Advisor
          </span>
          <span aria-hidden className="flex h-5 w-9 items-center justify-end rounded-full bg-gold-400 p-0.5">
            <span className="size-4 rounded-full bg-white shadow" />
          </span>
        </div>
        <div aria-hidden className="mt-4 space-y-1.5 rounded-xl bg-brand-950 p-3 font-mono">
          {["w-3/4", "w-1/2 ml-3", "w-2/3 ml-3", "w-1/3"].map((w) => (
            <span key={w} className={`block h-1.5 rounded-full bg-gold-400/70 ${w}`} />
          ))}
        </div>
      </div>
      <Chip glyph="bolt" className="-top-3 right-2 sm:right-8">
        Automated trading
      </Chip>
    </>
  );
}

function LatencyScene() {
  return (
    <div className="relative grid w-full max-w-xs place-items-center">
      <svg aria-hidden viewBox="0 0 200 120" className="w-full">
        <path d="M20 110 A80 80 0 0 1 180 110" fill="none" stroke="rgb(255 255 255 / 0.2)" strokeWidth="14" strokeLinecap="round" />
        <path d="M20 110 A80 80 0 0 1 166 66" fill="none" stroke="rgb(253 206 42)" strokeWidth="14" strokeLinecap="round" />
        <path d="M100 110 L160 62" stroke="white" strokeWidth="4" strokeLinecap="round" />
        <circle cx="100" cy="110" r="9" fill="white" />
      </svg>
      <span className={`${card} -mt-4 flex items-center gap-2 px-4 py-2 text-sm font-bold`}>
        <Glyph name="bolt" className="size-4 text-brand-700" strokeWidth={2.4} /> Lightning-fast execution
      </span>
    </div>
  );
}

const scenes: Record<AdvantageArt, { glyph: GlyphName; render: (page: AccountPage) => ReactNode }> = {
  spreads: { glyph: "chart", render: (page) => <SpreadsScene page={page} /> },
  routing: { glyph: "swap", render: () => <RoutingScene /> },
  network: { glyph: "globe", render: () => <NetworkScene /> },
  devices: { glyph: "laptop", render: () => <DevicesScene /> },
  commission: { glyph: "percent", render: (page) => <CommissionScene page={page} /> },
  transparency: { glyph: "shield", render: () => <TransparencyScene /> },
  execution: { glyph: "target", render: () => <ExecutionScene /> },
  instruments: { glyph: "layers", render: () => <InstrumentsScene /> },
  lot: { glyph: "scale", render: () => <LotScene /> },
  support: { glyph: "headset", render: () => <SupportScene /> },
  funding: { glyph: "wallet", render: (page) => <FundingScene page={page} /> },
  "virtual-funds": { glyph: "coins", render: () => <VirtualFundsScene /> },
  practice: { glyph: "candles", render: () => <PracticeScene /> },
  experts: { glyph: "refresh", render: () => <ExpertsScene /> },
  latency: { glyph: "bolt", render: () => <LatencyScene /> },
};

export function AdvantageArtPanel({ page, index }: { page: AccountPage; index: number }) {
  const scene = scenes[page.advantages[index].art];
  return (
    <ArtPanel id={`${page.slug}-advantage-${index}`} glyph={scene.glyph} tone={index % 2 ? "gold" : "purple"} className="w-full rounded-[2rem]">
      <div className="relative grid min-h-[20rem] place-items-center p-8 sm:min-h-[24rem] sm:p-12">{scene.render(page)}</div>
    </ArtPanel>
  );
}

const tierGlyphs: Record<(typeof accountTiers)[number]["name"], GlyphName> = {
  Standard: "user",
  Pro: "trophy",
  ECN: "signal",
  Cent: "coins",
  "Swap-Free": "moon",
};

export function TierGlyph({ name, className }: { name: (typeof accountTiers)[number]["name"]; className?: string }) {
  return <Tile glyph={tierGlyphs[name]} className={className} />;
}

// Phone showing the account switcher, one row per live tier.
export function AccountTiersArt() {
  return (
    <ArtPanel id="accounts-overview-phone" glyph="wallet" tone="purple" className="w-full rounded-[2rem]">
      <div className="relative grid min-h-[30rem] place-items-center p-8 sm:p-12">
        <div className="w-60 rounded-[2.25rem] bg-brand-950 p-2.5 shadow-[0_40px_80px_-30px_rgb(20_6_40/0.8)] ring-1 ring-white/25">
          <div className="overflow-hidden rounded-[1.75rem] bg-white">
            <div className="bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)] px-4 pt-3 pb-5 text-white">
              <span aria-hidden className="mx-auto block h-1.5 w-14 rounded-full bg-white/25" />
              <p className="mt-4 text-[10px] font-bold tracking-[0.16em] text-gold-400 uppercase">Pipze</p>
              <p className="font-display text-lg font-bold">Trading Accounts</p>
            </div>
            <ul className="-mt-3 space-y-1.5 px-3 pb-4">
              {accountTiers.map((tier, i) => (
                <li
                  key={tier.name}
                  className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 ${i === 1 ? "bg-gold-400 text-brand-950" : "bg-white text-brand-950 ring-1 ring-brand-300/40"}`}
                >
                  <TierGlyph name={tier.name} className="size-7 rounded-lg" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-bold">{tier.name}</span>
                    <span className="block truncate text-[9px] text-brand-900/60">{tier.level}</span>
                  </span>
                  <span className="text-[9px] font-bold">{tier.tags[0]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Chip glyph="users" className="top-10 -left-1 sm:left-4">
          For all experience levels
        </Chip>
        <Chip glyph="layers" className="right-0 bottom-12 sm:right-4">
          1,000+ instruments
        </Chip>
      </div>
    </ArtPanel>
  );
}
