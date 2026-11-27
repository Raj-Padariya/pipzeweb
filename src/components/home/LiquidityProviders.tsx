import Image from "next/image";
import { liquidityProviders } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Each column starts at a different logo so neighbours never show the same bank side by side.
const columns = [0, 4, 8].map((offset) => [...liquidityProviders.slice(offset), ...liquidityProviders.slice(0, offset)]);
const COLUMN_SPEED_S = [34, 28, 40];

const facts = [
  { value: String(liquidityProviders.length), label: "Core liquidity providers" },
  { value: "STP", label: "No dealing desk" },
  { value: "0.0", label: "Spreads from (pips)" },
];

export function LiquidityProviders() {
  return (
    <Section tone="light" className="pt-0 pb-6 sm:pt-0 sm:pb-8">
      <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <div className="min-w-0">
          <SectionHeading
            label="Liquidity Providers"
            eyebrow="Built on Trust & Transparency"
            title={
              <>
                Backed by Core <span>Liquidity Providers</span> in Forex Trading World.
              </>
            }
          />
          <dl className="mt-8 grid grid-cols-3 gap-3">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse rounded-2xl border border-line bg-white p-4">
                <dt className="mt-1 text-xs leading-snug text-muted">{fact.label}</dt>
                <dd className="font-display text-2xl font-bold text-brand-700 sm:text-3xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Tilted logo wall: three columns scrolling vertically, the middle one against the others, while a gold beam scans down.
            Only the first copy of the first column is announced, so screen readers hear each provider once. */}
        <div className="min-w-0 [perspective:1400px]">
          <div className="relative h-[24rem] overflow-hidden rounded-[2rem] border border-line bg-[linear-gradient(135deg,rgb(95_37_158/0.06),rgb(253_206_42/0.08))] px-4 shadow-[0_40px_80px_-50px_rgb(95_37_158/0.7)] [mask-image:linear-gradient(180deg,transparent,#000_16%,#000_84%,transparent)] sm:h-[26rem] lg:[transform:rotateY(-12deg)_rotateX(5deg)]">
            <span aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
              <span className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-gold-400/25 to-transparent [animation:lp-scan_5s_ease-in-out_infinite] motion-reduce:hidden" />
            </span>
            <div className="grid h-full grid-cols-2 gap-3 sm:grid-cols-3">
              {columns.map((column, c) => (
                <ul
                  key={c}
                  className={`flex flex-col gap-3 pb-3 [animation:marquee-y_var(--speed)_linear_infinite] motion-reduce:[animation:none] hover:[animation-play-state:paused] ${c === 2 ? "max-sm:hidden" : ""}`}
                  style={{ "--speed": `${COLUMN_SPEED_S[c]}s`, animationDirection: c === 1 ? "reverse" : "normal" } as React.CSSProperties}
                >
                  {[...column, ...column].map((src, i) => {
                    const decorative = c > 0 || i >= column.length;
                    return (
                      <li
                        key={src + i}
                        aria-hidden={decorative}
                        className="grid h-20 shrink-0 place-items-center rounded-2xl border border-line bg-white px-4 grayscale transition duration-300 hover:border-brand-700/40 hover:grayscale-0 hover:shadow-[0_14px_30px_-20px_rgb(95_37_158/0.6)]"
                      >
                        <Image src={src} alt={decorative ? "" : "Liquidity provider logo"} width={160} height={48} className="h-8 w-auto max-w-full object-contain" />
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
