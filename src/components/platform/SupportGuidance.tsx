import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { GlyphTile, lightCard } from "@/components/platform/PlatformArt";
import { supportGuidance, supportGuidanceTitle } from "@/content/platform-shared";

export function SupportGuidance({ tone = "muted" }: { tone?: "light" | "muted" }) {
  return (
    <Section tone={tone}>
      <SectionHeading align="center" eyebrow="Empowering Traders Worldwide" title={supportGuidanceTitle} />
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {supportGuidance.map((item, i) => (
          <Reveal key={item.title} delay={i * 80} className={`p-7 transition hover:-translate-y-1 ${lightCard}`}>
            <GlyphTile glyph={item.glyph} size="md" />
            <h3 className="mt-5 font-display text-xl font-bold text-ink">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
