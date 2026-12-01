import Image from "next/image";
import { links, liquidityProviders } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Names in the order of /images/lp-1..11.png in liquidityProviders.
const names = ["RBS", "Citibank", "UBS", "Morgan Stanley", "Bank of America", "Barclays", "BNP Paribas", "Citadel", "Deutsche Bank", "Nomura", "Societe Generale"];
const providers = liquidityProviders.map((src, i) => ({ src, name: names[i] ?? "Liquidity provider" }));

// These PNGs (Bank of America, Barclays, BNP Paribas) carry wide transparent padding, so they render far smaller than the rest.
const paddedLogos = new Set(["/images/lp-5.png", "/images/lp-6.png", "/images/lp-7.png"]);

const facts = [
  { value: `${liquidityProviders.length}`, label: "Core liquidity providers" },
  { value: "STP", label: "No dealing desk" },
  { value: "0.0", label: "Spreads from (pips)" },
];

// Each column starts at a different logo so neighbouring columns never line up the same bank.
const columns = [
  { offset: 0, motion: "[animation:lp-scroll-up_30s_linear_infinite]", hideOnPhone: false },
  { offset: 4, motion: "[animation:lp-scroll-down_34s_linear_infinite]", hideOnPhone: false },
  { offset: 8, motion: "[animation:lp-scroll-up_38s_linear_infinite]", hideOnPhone: true },
].map((col) => ({ ...col, items: [...providers.slice(col.offset), ...providers.slice(0, col.offset)] }));

function LogoColumn({ items, motion, hidden }: { items: typeof providers; motion: string; hidden: boolean }) {
  return (
    // The list is rendered twice so the loop is seamless; the copy is hidden from assistive tech.
    <div className={`flex flex-col gap-3 group-hover:[animation-play-state:paused] motion-reduce:[animation:none] ${motion}`}>
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1 || hidden} className="flex flex-col gap-3">
          {items.map((p) => (
            <li
              key={p.src}
              className="flex h-20 items-center justify-center overflow-hidden rounded-2xl bg-white px-5 ring-1 ring-brand-300/40 shadow-[0_14px_30px_-22px_rgb(61_23_102/0.5)]"
            >
              <Image
                src={p.src}
                alt={copy === 0 ? p.name : ""}
                width={180}
                height={56}
                className={`h-9 w-full object-contain ${paddedLogos.has(p.src) ? "scale-[2]" : ""}`}
              />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function LiquidityProviders() {
  return (
    <Section tone="light">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        {/* Text stays first on phones; on desktop the logo wall moves to the left. */}
        <Reveal className="min-w-0 lg:order-2">
          <SectionHeading
            label="Liquidity Providers"
            eyebrow="Built on Trust & Transparency"
            title={
              <>
                Backed by Core <span>Liquidity Providers</span> in Forex Trading World.
              </>
            }
          />

          <dl className="relative isolate mt-8 grid grid-cols-3 overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#4a1d80_0%,#3d1766_55%,#2a0f50_100%)] text-white shadow-[0_24px_50px_-26px_rgb(61_23_102/0.8)]">
            <span aria-hidden className="absolute -top-16 -right-10 -z-10 size-48 rounded-full bg-gold-400/20 blur-3xl" />
            {facts.map((fact, i) => (
              <div key={fact.label} className={`flex flex-col px-3 py-6 text-center sm:px-5 ${i > 0 ? "border-l border-white/12" : ""}`}>
                <dt className="order-2 mt-1.5 text-xs leading-snug text-white/70 sm:text-sm">{fact.label}</dt>
                <dd className="order-1 font-display text-3xl font-bold text-gold-400 sm:text-4xl">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <ButtonLink href={links.register} className="mt-8 rounded-full">
            Open Live Account
          </ButtonLink>
        </Reveal>

        <div
          aria-label="Our liquidity providers"
          role="region"
          className="group relative h-[24rem] overflow-hidden rounded-[2rem] bg-[#f3ecfb] p-3 ring-1 ring-brand-300/40 [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_86%,transparent)] sm:h-[28rem] sm:p-4"
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.offset} className={col.hideOnPhone ? "max-sm:hidden" : ""}>
                <LogoColumn items={col.items} motion={col.motion} hidden={col.offset !== 0} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
