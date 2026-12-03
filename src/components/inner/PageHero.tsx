import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { HeroChartMesh } from "@/components/home5/HeroChartMesh";

export type Crumb = { label: string; href?: string };

type PageHeroProps = {
  crumbs: Crumb[];
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
};

// Same stage as the home-5 Hero: deep purple with violet crown/side glows, a gold floor glow and the chart-mesh terrain.
export function PageHero({ crumbs, eyebrow, title, text, actions, aside }: PageHeroProps) {
  return (
    <section className="theme-dark relative isolate overflow-clip bg-[#2a0f50] pt-40 pb-20 text-ink sm:pb-24 md:pt-48">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_50%_0%,rgb(133_71_194/0.6),transparent_60%),radial-gradient(40rem_34rem_at_0%_55%,rgb(110_51_176/0.45),transparent_65%),radial-gradient(40rem_34rem_at_100%_55%,rgb(110_51_176/0.45),transparent_65%),radial-gradient(40rem_30rem_at_50%_90%,rgb(253_206_42/0.12),transparent_60%)]"
      />
      <HeroChartMesh />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />

      <div className={`relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:px-8 ${aside ? "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16" : ""}`}>
        <Reveal className="flex flex-col items-start">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/60">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {i > 0 && (
                    <svg aria-hidden viewBox="0 0 16 16" className="size-3 text-gold-400" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m6 4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {c.href ? (
                    <a href={c.href} className="hover:text-gold-300">
                      {c.label}
                    </a>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-white">
            <span className="relative flex size-2">
              <span className="absolute inset-0 rounded-full bg-gold-400 animate-ping-slow motion-reduce:[animation:none]" />
              <span className="relative size-2 rounded-full bg-gold-400" />
            </span>
            {eyebrow}
          </span>

          <h1 className="page-hero-title mt-6 text-[2.5rem] leading-[1.06] font-bold text-white sm:text-5xl lg:text-[3.75rem]">{title}</h1>
          {text && <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">{text}</p>}
          {actions && <div className="mt-9 flex flex-wrap gap-3 [&_a]:rounded-full [&_a]:focus-visible:outline-gold-400">{actions}</div>}
        </Reveal>

        {aside && (
          <Reveal variant="right" delay={150} className="theme-light">
            {aside}
          </Reveal>
        )}
      </div>
    </section>
  );
}
