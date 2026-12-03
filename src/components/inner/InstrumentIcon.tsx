import { Glyph } from "@/components/art/Art";
import { MarketIcon } from "@/components/home5/MarketArt";
import type { InstrumentIconName } from "@/content/trading-instruments";

// Line icon for an instrument category: the home-5 market icons, plus a building for shares.
export function InstrumentIcon({ name, className = "size-6" }: { name: InstrumentIconName; className?: string }) {
  if (name === "shares") return <Glyph name="building" strokeWidth={1.8} className={className} />;
  return <MarketIcon market={name} className={className} />;
}
