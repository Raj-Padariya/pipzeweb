import Image from "next/image";
import { liquidityProviders } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function LiquidityProviders() {
  return (
    <Section tone="light" className="pt-0 sm:pt-0">
      <SectionHeading
        label="Liquidity Providers"
        eyebrow="Built on Trust & Transparency"
        title={
          <>
            Backed by Core <span>Liquidity Providers</span> in Forex Trading World.
          </>
        }
      />

      {/* Logo marquee; the second copy is decorative so screen readers hear each provider once. */}
      <div className="relative mt-12 -mx-4 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] sm:-mx-6 lg:-mx-8">
        <ul className="flex w-max animate-marquee items-center gap-4 pr-4 motion-reduce:animate-none hover:[animation-play-state:paused]">
          {[...liquidityProviders, ...liquidityProviders].map((src, i) => (
            <li
              key={src + i}
              aria-hidden={i >= liquidityProviders.length}
              className="grid h-24 w-48 shrink-0 place-items-center rounded-2xl border border-line bg-white px-6 grayscale transition hover:grayscale-0"
            >
              <Image src={src} alt={i >= liquidityProviders.length ? "" : "Liquidity provider logo"} width={160} height={48} className="h-9 w-auto max-w-full object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
