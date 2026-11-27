import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { tradingViewFeatures, tradingViewIntro } from "@/content/platform-shared";

export function TradingViewFeatures({ tone = "light" }: { tone?: "light" | "muted" }) {
  return (
    <Section tone={tone}>
      <SectionHeading align="center" eyebrow={tradingViewIntro.eyebrow} title={tradingViewIntro.title} text={tradingViewIntro.text} />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tradingViewFeatures.map((feature, i) => (
          <Reveal
            key={feature.title}
            delay={i * 70}
            className="group flex flex-col items-start rounded-[26px] border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-brand-700/30 hover:shadow-xl hover:shadow-brand-700/8"
          >
            <span className="grid size-24 place-items-center rounded-2xl bg-surface-muted transition group-hover:bg-brand-700/8">
              <Image src={feature.image} alt={feature.title} width={feature.width} height={feature.height} className="size-20 object-contain" />
            </span>
            <h3 className="mt-5 font-display text-lg font-bold text-ink">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{feature.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
