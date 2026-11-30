import Image from "next/image";
import { accountSteps, links } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

// Where each step chip floats around the phones from lg up (below that they form a plain list).
const CHIP_SLOTS = ["lg:top-[2%] lg:-left-10", "lg:top-[30%] lg:-right-8", "lg:bottom-[8%] lg:-left-16"];
const CHIP_DELAYS = ["0s", "1.2s", "2.4s"];

export function StartTrading() {
  return (
    <Section tone="light">
      <Reveal>
        {/* Brand-purple card on the light section; overflow-clip (not hidden) so nothing can scroll the card sideways. */}
        <div className="relative isolate overflow-clip rounded-[2.5rem] bg-[linear-gradient(135deg,#8547c2_0%,#5f259e_45%,#3d1766_100%)] px-7 pt-10 shadow-[0_40px_80px_-40px_rgb(61_23_102/0.8)] ring-1 ring-white/10 sm:px-12 sm:pt-12 lg:px-14 lg:pt-14">
          <div aria-hidden className="absolute -top-32 -left-24 -z-10 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.18),transparent)]" />
          <div aria-hidden className="absolute -right-20 -bottom-40 -z-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(253_206_42/0.18),transparent)]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.05)_0_2px,transparent_2px_22px)] [mask-image:linear-gradient(90deg,transparent_30%,#000)]" />

          <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
            <div className="flex flex-col items-start gap-6 lg:pb-14">
              <span className="eyebrow">Get Started</span>
              <h2 className="font-display text-3xl leading-[1.1] font-bold text-white sm:text-5xl">
                Start Trading with a <span className="text-gold-400">Pipze Account</span> Today.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-white/80">
                Trade with confidence on a secure and transparent platform. Designed for traders who value speed, reliability, and control.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={links.register} variant="white" className="rounded-full shadow-[0_14px_30px_-14px_rgb(0_0_0/0.6)]">
                  Open Live Account
                </ButtonLink>
                <ButtonLink href={links.mt5Apk} variant="outline-light" className="rounded-full border-white/35 text-white hover:border-white/70 hover:bg-white/10">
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

            {/* Phones rise out of a dark portal and sit flush on the card's bottom edge. */}
            <div className="relative self-end max-lg:order-last lg:col-start-2 lg:row-start-1">
              <div aria-hidden className="absolute -bottom-[45%] left-1/2 -z-10 aspect-square w-[95%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_30%,#8547c2,#5f259e_55%,#3d1766)] shadow-[0_0_0_14px_rgb(255_255_255/0.06),0_0_0_30px_rgb(255_255_255/0.03)]" />
              <div aria-hidden className="absolute -bottom-[52%] left-1/2 -z-10 aspect-square w-[110%] -translate-x-1/2 animate-[spin_40s_linear_infinite] rounded-full border-2 border-dashed border-gold-400/30 motion-reduce:animate-none" />
              <Image
                src="/images/markets/shared/footer-cta-mockup.png"
                alt="Pipze app on two phones"
                width={652}
                height={424}
                className="relative mx-auto block h-auto w-full max-w-[30rem] drop-shadow-[0_-14px_40px_rgb(26_12_51/0.35)]"
              />
            </div>

            <ol className="grid gap-3 sm:grid-cols-3 lg:pointer-events-none lg:relative lg:col-start-2 lg:row-start-1 lg:block">
              {accountSteps.map((step, i) => (
                <li
                  key={step.title}
                  className={`flex gap-3 rounded-2xl bg-white/85 p-4 shadow-[0_20px_40px_-22px_rgb(26_12_51/0.55)] ring-1 ring-black/5 backdrop-blur lg:absolute lg:w-56 lg:p-3.5 lg:animate-bob lg:motion-reduce:animate-none ${CHIP_SLOTS[i] ?? ""}`}
                  style={{ animationDelay: CHIP_DELAYS[i] }}
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-700 font-display text-sm font-bold text-gold-400">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-base font-bold text-brand-950">{step.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-brand-950/70">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
