import { Reveal } from "@/components/ui/Reveal";
import { GlyphTile, lightCard } from "@/components/platform/PlatformArt";
import type { PlatformFeature, PlatformGlyphFeature } from "@/content/platform-shared";

type PlatformFeatureListProps = {
  items: (PlatformFeature | PlatformGlyphFeature)[];
  columns?: 1 | 2;
};

export function PlatformFeatureList({ items, columns = 1 }: PlatformFeatureListProps) {
  const grid = columns === 2 ? "sm:grid-cols-2" : "";
  return (
    <div className={`grid gap-3 ${grid}`}>
      {items.map((item, i) => (
        <Reveal key={item.title} delay={i * 60} className={`flex gap-4 p-5 transition hover:-translate-y-1 ${lightCard}`}>
          <GlyphTile glyph={"glyph" in item ? item.glyph : "check"} size="sm" />
          <div>
            <h3 className="font-display text-base font-bold text-ink">{item.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
