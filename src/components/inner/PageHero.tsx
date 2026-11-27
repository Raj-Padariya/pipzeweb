import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

export type Crumb = { label: string; href?: string };

type PageHeroProps = {
  crumbs: Crumb[];
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  /** The live page's hero banner; shown as a soft photo layer that fades into the light surface. */
  banner?: string;
};

export function PageHero({ crumbs, eyebrow, title, text, actions, aside, banner }: PageHeroProps) {
  return (
      <section className="relative isolate overflow-clip bg-surface-muted pt-40 pb-20 sm:pb-24 md:pt-56">
      {banner && (
        <>
          <Image src={banner} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-30" />
          <div aria-hidden className="absolute inset-0 -z-20 bg-[linear-gradient(100deg,var(--color-surface-muted)_35%,rgb(247_243_251/0.82)_65%,rgb(247_243_251/0.55))]" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-20 h-32 bg-gradient-to-t from-surface-muted to-transparent" />
        </>
      )}
      <div aria-hidden className="glow absolute -top-64 left-1/2 -z-10 h-[40rem] w-[min(80rem,150%)] -translate-x-1/2 [--glow-color:rgb(133_71_194/0.22)]" />
      <div aria-hidden className="glow absolute -right-40 bottom-0 -z-10 size-[30rem] [--glow-color:rgb(253_206_42/0.18)]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(95_37_158/0.14)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_at_top,#000,transparent_70%)]"
      />

      <div className={`relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:px-8 ${aside ? "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16" : ""}`}>
        <Reveal className="flex flex-col items-start">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {i > 0 && (
                    <svg aria-hidden viewBox="0 0 16 16" className="size-3 text-brand-500" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m6 4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {c.href ? (
                    <a href={c.href} className="hover:text-brand-700">
                      {c.label}
                    </a>
                  ) : (
                    <span aria-current="page" className="text-brand-700">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <span className="glass mt-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-brand-700">
            <span aria-hidden className="size-1.5 rounded-full bg-gold-400 shadow-[0_0_10px_2px_rgb(253_206_42/0.6)]" />
            {eyebrow}
          </span>

          <h1 className="mt-5 text-4xl leading-[1.05] font-bold text-ink sm:text-5xl lg:text-6xl [&_span]:text-accent">{title}</h1>
          {text && <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{text}</p>}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </Reveal>

        {aside && (
          <Reveal variant="right" delay={150}>
            {aside}
          </Reveal>
        )}
      </div>
    </section>
  );
}
