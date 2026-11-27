import Image from "next/image";
import { links, liquidityProviders, stpFeatures } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpreadCountdown } from "./SpreadCountdown";

// Order routing explained in three rows: your order -> Pipze STP -> liquidity providers.
function ExecutionFlow() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-full max-w-xs rounded-2xl bg-white p-3 text-ink">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-muted">Your Order</span>
          <span className="font-display font-semibold">EUR/USD</span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-1.5 text-center text-xs font-semibold text-white">
          <span className="rounded-lg bg-[#d9342b] py-1.5">SELL</span>
          <span className="rounded-lg bg-[#2e8b3a] py-1.5">BUY</span>
        </div>
      </div>
      <span aria-hidden className="h-6 w-px border-l-2 border-dashed border-gold-400" />
      <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
        <Image src="/images/favicon.png" alt="" width={32} height={32} className="size-8" />
        <span className="font-display text-sm font-semibold text-white">Pipze STP</span>
      </div>
      <span aria-hidden className="h-6 w-px border-l-2 border-dashed border-gold-400" />
      <div className="grid w-full grid-cols-4 gap-2">
        {liquidityProviders.slice(0, 4).map((src) => (
          <span key={src} className="grid h-12 place-items-center rounded-xl bg-white p-2">
            <Image src={src} alt="Liquidity provider" width={48} height={32} className="max-h-full w-auto object-contain" />
          </span>
        ))}
      </div>
      <p className="text-[11px] font-semibold tracking-[0.16em] text-white/60 uppercase">Liquidity Providers</p>
    </div>
  );
}

export function StpBroker() {
  return (
    <Section tone="light">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <SectionHeading
            label="STP Execution"
            eyebrow="Trusted by Traders Worldwide"
            title={
              <>
                Globally <span>STP Broker</span>.
              </>
            }
            text="Pipze forex low spread broker, offers direct market access with 0.0 pip spreads, fast execution, and no dealing desk trade globally with full transparency."
          />
          <ButtonLink href={links.register} className="mt-8 rounded-full">
            Start Trading
          </ButtonLink>
        </div>

        <Reveal delay={100}>
          <div className="brand-panel on-brand grid gap-8 rounded-[2rem] p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:p-8">
            <div className="text-center sm:text-left">
              <p className="text-sm text-white/70">Spreads from</p>
              <SpreadCountdown />
              <p className="mt-1 font-display text-xl font-semibold">pips</p>
            </div>
            <ExecutionFlow />
          </div>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {stpFeatures.map((feature, i) => (
          <Reveal key={feature.title} delay={i * 80} className="h-full">
            <article className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-surface-muted p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-700/30 hover:bg-white hover:shadow-[0_20px_40px_-28px_rgb(95_37_158/0.6)] sm:p-7">
              <span className="grid size-14 place-items-center rounded-full bg-white ring-1 ring-line transition group-hover:bg-brand-700/8">
                <Image src={feature.icon} alt="" width={28} height={28} className="size-7 object-contain" />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-ink">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{feature.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
