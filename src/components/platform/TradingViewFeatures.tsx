import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { GlyphTile, MiniCandles, darkCard, lightCard } from "@/components/platform/PlatformArt";
import { tradingViewFeatures, tradingViewIntro } from "@/content/platform-shared";

export function TradingViewFeatures({ tone = "light" }: { tone?: "light" | "muted" | "dark" }) {
  const isDark = tone === "dark";
  const cardClass = isDark ? darkCard : lightCard;
  const stageClass = isDark ? "bg-white/5 ring-1 ring-white/10" : "bg-surface-muted ring-1 ring-brand-300/30";
  return (
    <Section tone={tone} glow={isDark ? "top" : undefined}>
      <SectionHeading align="center" eyebrow={tradingViewIntro.eyebrow} title={tradingViewIntro.title} text={tradingViewIntro.text} />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tradingViewFeatures.map((feature, i) => (
          <Reveal
            key={feature.title}
            delay={i * 70}
            className={`group flex flex-col items-start p-6 transition hover:-translate-y-1 ${cardClass}`}
          >
            <span className={`relative flex h-24 w-full items-end overflow-hidden rounded-[1.25rem] px-3 pb-2 ${stageClass}`}>
              <MiniCandles count={18} seed={i + 2} tone={isDark ? "dark" : "light"} line className="h-14 w-full opacity-60" />
              <GlyphTile glyph={feature.glyph} tone={isDark ? "dark" : "light"} size="lg" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition group-hover:scale-105" />
            </span>
            <h3 className="mt-5 font-display text-lg font-bold text-ink">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{feature.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
