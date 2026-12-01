"use client";

import { useState } from "react";
import { links } from "@/content/site";
import { forexFaqs } from "@/content/forex-market";
import { negativeBalanceFaqs } from "@/content/funding-negative-balance";
import { signalFaqs } from "@/content/market-analysis";
import { mt5BrokerFaq } from "@/content/platform-mt5-broker";
import { webTradeFaq } from "@/content/platform-web-trade-vp";
import { overviewFaqs } from "@/content/trading-overview";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Real pipze.com FAQ entries from across the site's pages, picked by question text.
const faqPool = [...overviewFaqs, ...negativeBalanceFaqs, ...mt5BrokerFaq, ...webTradeFaq, ...forexFaqs, ...signalFaqs];

// Groups the questions by topic for the category list.
const categories = [
  { label: "Accounts", questions: ["What is a Forex Trading Account?", "How do I open a trading account with PIPZE?", "What is the minimum deposit required to start trading?", "Is Negative Balance Protection available for all account types?"] },
  { label: "Platforms", questions: ["What platforms can I use to trade?", "Can I trade on mobile?", "Is MetaTrader 5 free to use?", "What is Pipze Web Trader?"] },
  { label: "Trading", questions: ["What are spreads and how do they work?", "What is leverage and how does it work?", "What are the trading hours?", "What instruments can I trade on PIPZE?"] },
  { label: "Funds & Safety", questions: ["Is my money safe with PIPZE?", "How do I withdraw funds from my trading account?", "What are the fees for withdrawing funds?", "What is Negative Balance Protection?"] },
  { label: "Learning & Support", questions: ["Do you offer educational resources for beginners?", "Do you offer customer support?", "Is forex trading an option for beginners?", "Are these signals suitable for beginners?"] },
];

export function HomeFaq() {
  const [active, setActive] = useState(0);
  const items = categories[active].questions.flatMap((question) => {
    const item = faqPool.find((faq) => faq.q === question);
    return item ? [item] : [];
  });

  return (
    <Section tone="light">
      <SectionHeading
        align="center"
        label="FAQ"
        title={
          <>
            Frequently Asked <span>Questions</span>.
          </>
        }
        text="Quick answers about accounts, platforms, trading and your funds."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-[18rem_1fr]">
        <div className="flex min-w-0 flex-col gap-5">
          <div role="tablist" aria-label="FAQ categories" className="card no-scrollbar flex gap-1 overflow-x-auto p-2 lg:flex-col">
            {categories.map((category, i) => {
              const selected = i === active;
              return (
                <button
                  key={category.label}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="home-faq-panel"
                  onClick={() => setActive(i)}
                  className={`flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-xl px-4 text-left text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-brand-700 ${
                    selected ? "bg-brand-700 text-white" : "text-ink hover:bg-surface-muted"
                  }`}
                >
                  {category.label}
                  <span className={`text-xs ${selected ? "text-gold-400" : "text-muted"}`}>{category.questions.length}</span>
                </button>
              );
            })}
          </div>
          <div className="hidden rounded-[1.5rem] bg-gradient-to-br from-brand-950 via-brand-800 to-brand-700 p-6 ring-1 ring-gold-400/30 lg:block">
            <p className="font-display text-lg font-bold text-white">Still have questions?</p>

            <ButtonLink href={links.faq} className="mt-5 w-full justify-center rounded-full">
              View all FAQs
            </ButtonLink>
          </div>
        </div>

        <div id="home-faq-panel" role="tabpanel" className="flex min-w-0 flex-col gap-3">
          {items.map((item, i) => (
            <details key={item.q} name="home-faq" open={i === 0} className="group rounded-2xl border border-line bg-surface-muted p-0 transition open:bg-white open:shadow-[0_18px_40px_-30px_rgb(95_37_158/0.6)] [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-[inherit] px-5 py-4 font-display text-base font-semibold text-ink focus-visible:outline-2 focus-visible:outline-brand-700 sm:px-6 sm:py-5 sm:text-lg">
                {item.q}
                <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-brand-700 ring-1 ring-line transition group-open:rotate-45 group-open:bg-gold-400 group-open:text-brand-950 group-open:ring-gold-400">
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M8 3v10M3 8h10" />
                  </svg>
                </span>
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6">{item.a}</p>
            </details>
          ))}
          <ButtonLink href={links.faq} variant="outline" className="mt-2 w-fit rounded-full lg:hidden">
            View all FAQs
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
