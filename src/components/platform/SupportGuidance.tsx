import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { supportGuidance, supportGuidanceTitle } from "@/content/platform-shared";

export function SupportGuidance({ tone = "muted" }: { tone?: "light" | "muted" }) {
  return (
    <Section tone={tone}>
      <SectionHeading align="center" eyebrow="Empowering Traders Worldwide" title={supportGuidanceTitle} />
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {supportGuidance.map((item, i) => (
          <Reveal key={item.title} delay={i * 80} className="rounded-[26px] border border-line bg-white p-7 transition hover:border-brand-700/30 hover:shadow-lg hover:shadow-brand-700/5">
            <span className="grid size-14 place-items-center rounded-2xl bg-brand-700/8">
              <Image src={item.image} alt="" width={item.width} height={item.height} className="h-7 w-auto" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold text-ink">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
