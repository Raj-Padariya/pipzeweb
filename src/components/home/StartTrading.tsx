import Image from "next/image";
import { accountSteps, links } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function StartTrading() {
  return (
    <Section tone="light">
      <Reveal>
        <div className="on-brand relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-950 via-brand-900 to-brand-700 p-7 ring-1 ring-gold-400/30 sm:p-10 lg:p-14">
          <div aria-hidden className="absolute -top-40 -right-32 -z-10 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(253_206_42/0.18),transparent)]" />
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12">
            <div className="flex flex-col items-start gap-6">
              <span className="eyebrow">Get Started</span>
              <h2 className="font-display text-3xl leading-[1.1] font-bold text-white sm:text-5xl">
                Start Trading with a <span className="text-gold-400">Pipze Account</span> Today.
              </h2>
              <p className="text-base leading-relaxed text-white/75">
                Trade with confidence on a secure and transparent platform. Designed for traders who value speed, reliability, and control.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={links.register} className="rounded-full">
                  Open Live Account
                </ButtonLink>
                <ButtonLink href={links.mt5Apk} variant="outline-light" className="rounded-full border-white/30 text-white hover:border-white/60 hover:bg-white/10">
                  Download MT5 APK
                </ButtonLink>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a href={links.pipproApp} target="_blank" rel="noopener noreferrer" className="rounded-xl transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-gold-400">
                  <Image src="/images/markets/shared/google-play.png" alt="Get it on Google Play" width={378} height={112} className="h-11 w-auto" />
                </a>
                <a href={links.mt5Ios} target="_blank" rel="noopener noreferrer" className="rounded-xl transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-gold-400">
                  <Image src="/images/markets/shared/app-store.png" alt="Download on the App Store" width={378} height={112} className="h-11 w-auto" />
                </a>
              </div>
            </div>
            <Image
              src="/images/markets/shared/footer-cta-mockup.png"
              alt="Pipze app on two phones"
              width={652}
              height={424}
              className="mx-auto h-auto w-full max-w-lg drop-shadow-2xl transition-transform duration-500 hover:-translate-y-2"
            />
          </div>

          <ol className="mt-10 grid gap-3 border-t border-white/12 pt-8 md:grid-cols-3">
            {accountSteps.map((step, i) => (
              <li key={step.title} className="flex gap-4 rounded-2xl bg-white/[0.07] p-5 ring-1 ring-white/12">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold-400 font-display text-base font-bold text-brand-950">{i + 1}</span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/75">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  );
}
