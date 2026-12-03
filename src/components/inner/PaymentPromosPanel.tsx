import { Ribbons } from "@/components/home5/Platforms";
import { purpleFill } from "@/components/inner/FundingFeesArt";
import { links } from "@/content/site";
import { paymentPromos } from "@/content/funding-payment-options";

const hrefFor = (href: (typeof paymentPromos)[number]["href"]) => (href === "login" ? links.login : href === "bonus" ? links.depositBonus : href);

// Payment options hero: the live page's three promo cards, stacked like a deposit flow (transfer → convert → boost).
export function PaymentPromosPanel() {
  return (
    <ol className="relative grid gap-3">
      <span aria-hidden className="absolute top-8 bottom-8 left-[27px] w-px bg-gradient-to-b from-brand-700/40 via-brand-700/20 to-gold-400/60" />
      {paymentPromos.map((promo, i) => {
        const featured = i === paymentPromos.length - 1;
        return (
          <li
            key={promo.label}
            style={{ animationDelay: `${i * 120}ms` }}
            className={`animate-pass-in relative isolate flex flex-wrap items-center gap-4 overflow-hidden rounded-[1.75rem] p-4 sm:flex-nowrap sm:p-5 ${
              featured ? `text-white shadow-[0_24px_50px_-26px_rgb(61_23_102/0.7)] ${purpleFill}` : "bg-white text-ink shadow-[0_18px_40px_-28px_rgb(61_23_102/0.35)] ring-1 ring-brand-300/40"
            }`}
          >
            {featured && <Ribbons id="po-promo" tone="dark" className="inset-0 h-full w-full" />}
            <span
              className={`grid size-[22px] shrink-0 place-items-center rounded-full text-[11px] font-bold ring-4 ${
                featured ? "bg-gold-400 text-brand-950 ring-white/15" : "bg-gold-400 text-brand-950 ring-white"
              }`}
            >
              {i + 1}
            </span>
            <div className="min-w-0 flex-1 basis-[calc(100%-38px)] sm:basis-0">
              <p className={`text-[11px] font-bold tracking-[0.16em] uppercase ${featured ? "text-gold-400" : "text-brand-700"}`}>{promo.label}</p>
              <p className="mt-1 font-display text-base leading-snug font-bold sm:text-lg">{promo.title}</p>
            </div>
            <a
              href={hrefFor(promo.href)}
              className={`ml-[38px] inline-flex min-h-10 shrink-0 items-center rounded-full px-4 text-xs font-bold whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 sm:ml-0 ${
                featured ? "bg-gold-400 text-brand-950 hover:bg-gold-300" : "border border-brand-700/20 text-brand-700 hover:bg-brand-700 hover:text-white"
              }`}
            >
              {promo.cta}
            </a>
          </li>
        );
      })}
    </ol>
  );
}
