import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import { Glyph } from "@/components/art/Art";
import { Ribbons } from "@/components/home5/Platforms";

export type GlyphName = ComponentProps<typeof Glyph>["name"];

export const lightCard = "rounded-[1.75rem] bg-white ring-1 ring-brand-300/40 shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)]";
export const purpleFill = "bg-[linear-gradient(135deg,#6e33b0_0%,#4a1d80_50%,#2a0f50_100%)]";

const tileSizes = { sm: "size-9 rounded-xl [&_svg]:size-4.5", md: "size-12 rounded-2xl [&_svg]:size-6", lg: "size-16 rounded-[1.25rem] [&_svg]:size-8" };

// Home-5 icon tile: purple gradient, gold line glyph.
export function Tile({ glyph, size = "md", className = "" }: { glyph: GlyphName; size?: keyof typeof tileSizes; className?: string }) {
  return (
    <span aria-hidden className={`grid shrink-0 place-items-center text-gold-400 shadow-[0_14px_28px_-12px_rgb(95_37_158/0.7)] ring-1 ring-white/10 ${purpleFill} ${tileSizes[size]} ${className}`}>
      <Glyph name={glyph} />
    </span>
  );
}

// White floating info chip used inside the scenes.
export function Chip({ glyph, children, className = "" }: { glyph?: GlyphName; children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full bg-white py-1.5 pr-3.5 pl-1.5 text-xs font-semibold whitespace-nowrap text-brand-900 shadow-[0_14px_30px_-14px_rgb(20_6_40/0.6)] ${glyph ? "" : "pl-3.5"} ${className}`}>
      {glyph && (
        <span aria-hidden className="grid size-6 place-items-center rounded-full bg-gold-400 text-brand-950">
          <Glyph name={glyph} className="size-3.5" strokeWidth={2.2} />
        </span>
      )}
      {children}
    </span>
  );
}

// Home-5 gradient panel (ribbons, inner frame, glyph watermark) that hosts each illustration.
export function ScenePanel({ id, glyph, tone = "purple", className = "", children }: { id: string; glyph: GlyphName; tone?: "purple" | "gold"; className?: string; children: ReactNode }) {
  const toneClass = tone === "gold" ? "bg-gold-400 text-brand-950" : `${purpleFill} text-white`;
  return (
    <div aria-hidden className={`relative isolate flex flex-col overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgb(61_23_102/0.6)] ${toneClass} ${className}`}>
      <Ribbons id={id} tone={tone === "gold" ? "light" : "dark"} className="inset-0 h-full w-full" />
      <span className={`pointer-events-none absolute -right-10 -bottom-10 -z-10 ${tone === "gold" ? "text-brand-950/10" : "text-white/10"}`}>
        <Glyph name={glyph} className="size-64" strokeWidth={1} />
      </span>
      <div className={`pointer-events-none absolute inset-3 rounded-[1.4rem] border ${tone === "gold" ? "border-brand-950/15" : "border-white/15"}`} />
      <div className="relative flex flex-1 flex-col items-center justify-center p-6 sm:p-10">{children}</div>
    </div>
  );
}

// Shield with stacked check chips: one chip per protection point.
export function ShieldScene({ id, items, className = "" }: { id: string; items: string[]; className?: string }) {
  return (
    <ScenePanel id={id} glyph="shield" className={className}>
      <div className="flex w-full max-w-sm flex-col items-center gap-6 sm:flex-row sm:items-center">
        <span className="relative grid size-32 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/20">
          <span className="absolute inset-3 rounded-full border border-dashed border-gold-400/50 motion-safe:animate-[spin_24s_linear_infinite]" />
          <span className="grid size-20 place-items-center rounded-[1.5rem] bg-gold-400 text-brand-950 shadow-[0_18px_36px_-12px_rgb(253_206_42/0.8)]">
            <Glyph name="shield" className="size-11" strokeWidth={1.8} />
          </span>
        </span>
        <ul className="grid w-full gap-2">
          {items.map((item, i) => (
            <li key={item} style={{ marginLeft: `${(i % 3) * 0.6}rem` }}>
              <Chip glyph="check">{item}</Chip>
            </li>
          ))}
        </ul>
      </div>
    </ScenePanel>
  );
}

export type MethodBrand = { mark: string; color: string } | { image: string } | { glyph: GlyphName };

// Payment method mark: an allowed logo image, a brand-coloured monogram, or a glyph.
export function MethodMark({ brand, className = "size-9 rounded-xl" }: { brand: MethodBrand; className?: string }) {
  if ("image" in brand) {
    return (
      <span aria-hidden className={`grid shrink-0 place-items-center bg-white p-1.5 ring-1 ring-brand-300/40 ${className}`}>
        <Image src={brand.image} alt="" width={56} height={56} className="h-full w-auto object-contain" />
      </span>
    );
  }
  if ("glyph" in brand) {
    return (
      <span aria-hidden className={`grid shrink-0 place-items-center text-gold-400 ${purpleFill} ${className}`}>
        <Glyph name={brand.glyph} className="size-1/2" />
      </span>
    );
  }
  return (
    <span aria-hidden className={`grid shrink-0 place-items-center font-display text-sm font-bold text-white ${className}`} style={{ backgroundColor: brand.color }}>
      {brand.mark}
    </span>
  );
}
