import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import type { PlatformFeature, PlatformImageFeature } from "@/content/platform-shared";

type PlatformFeatureListProps = {
  items: (PlatformFeature | PlatformImageFeature)[];
  columns?: 1 | 2;
};

const hasImage = (item: PlatformFeature | PlatformImageFeature): item is PlatformImageFeature => "image" in item;

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function PlatformFeatureList({ items, columns = 1 }: PlatformFeatureListProps) {
  const grid = columns === 2 ? "sm:grid-cols-2" : "";
  return (
    <div className={`grid gap-3 ${grid}`}>
      {items.map((item, i) => (
        <Reveal
          key={item.title}
          delay={i * 60}
          className="group flex gap-4 rounded-[22px] border border-line bg-white p-5 transition hover:border-brand-700/30 hover:shadow-lg hover:shadow-brand-700/5"
        >
          {hasImage(item) ? (
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-700/8">
              <Image src={item.image} alt="" width={item.width} height={item.height} className="h-5 w-auto" />
            </span>
          ) : (
            // Only the stroke check can flip to white; live raster icons are dark and would vanish on purple.
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-700/8 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
              <CheckIcon />
            </span>
          )}
          <div>
            <h3 className="font-display text-base font-bold text-ink">{item.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
