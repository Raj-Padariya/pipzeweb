// Help center topics and the categorised FAQ. The live /faq page only renders the first answer server-side, so the other
// categories reuse the live FAQ answers already published on Pipze's trading, funding and platform pages.
import type { GlyphName } from "@/components/art/Art";
import type { FaqItem } from "@/components/inner/Faq";
import { negativeBalanceFaqs } from "@/content/funding-negative-balance";
import { paymentOptionsFaqs } from "@/content/funding-payment-options";
import { copyFaq } from "@/content/platform-copy-trading";
import { overviewFaq as platformFaqs } from "@/content/platform-overview";
import { overviewFaqs as tradingFaqs } from "@/content/trading-overview";

function pick(items: FaqItem[], ...questions: string[]): FaqItem[] {
  return questions.map((q) => {
    const item = items.find((i) => i.q === q);
    if (!item) throw new Error(`FAQ not found: ${q}`);
    return item;
  });
}

const openAccount: FaqItem = {
  q: "How do I open a trading account with Pipze?",
  a: "Opening a trading account with Pipze is quick and easy:",
  list: [
    "Click on \"Open Live Account\" or visit my.pipze.com/register",
    "Fill in your personal information (name, email, phone number)",
    "Choose your account type (Standard, ECN, Raw ECN, Cent, or Swap-Free)",
    "Complete the KYC (Know Your Customer) verification by uploading required documents",
    "Verify your email address",
    "Once approved, you can make your first deposit and start trading",
  ],
  after: "The entire process typically takes 15-30 minutes, and account approval is usually completed within 24 hours.",
};

export type FaqCategory = { id: string; title: string; text: string; glyph: GlyphName; items: FaqItem[] };

export const faqCategories: FaqCategory[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    text: "Everything you need to know to begin your trading journey with Pipze",
    glyph: "rocket",
    items: [
      openAccount,
      ...pick(
        tradingFaqs,
        "What is a Forex Trading Account?",
        "What is the minimum deposit required to start trading?",
        "Do you offer educational resources for beginners?",
        "Do you offer customer support?",
      ),
    ],
  },
  {
    id: "funds",
    title: "Funds",
    text: "Deposits, withdrawals, payment methods and processing times.",
    glyph: "wallet",
    items: paymentOptionsFaqs,
  },
  {
    id: "trading-knowledge",
    title: "Trading Knowledge Center",
    text: "Instruments, spreads, leverage and market hours explained.",
    glyph: "book",
    items: pick(
      tradingFaqs,
      "What instruments can I trade on PIPZE?",
      "What are spreads and how do they work?",
      "What is leverage and how does it work?",
      "What are the trading hours?",
    ),
  },
  {
    id: "trading-platforms",
    title: "Trading Platforms",
    text: "Web, desktop and mobile trading with Pipze.",
    glyph: "desktop",
    items: [...platformFaqs, ...pick(tradingFaqs, "Can I trade on mobile?")],
  },
  {
    id: "copy-trading",
    title: "Copy Trading",
    text: "Following master traders, fees and risk controls.",
    glyph: "copy",
    items: copyFaq,
  },
  {
    id: "pipze",
    title: "Pipze",
    text: "Fund safety and Negative Balance Protection.",
    glyph: "shield",
    items: [...pick(tradingFaqs, "Is my money safe with PIPZE?"), ...negativeBalanceFaqs],
  },
];

export const faqHero = {
  eyebrow: "Pipze Help Center",
  text: "Get instant clarity on accounts, platforms, deposits, and more.",
};

const faqItem = (categoryId: string, q: string) => pick(faqCategories.find((c) => c.id === categoryId)?.items ?? [], q)[0];

export const contactFaqs: FaqItem[] = [
  openAccount,
  faqItem("funds", "How Quick Are Deposits and Withdrawals with Pipze?"),
  faqItem("trading-platforms", "What platforms does Pipze offer for trading?"),
  faqItem("getting-started", "Do you offer customer support?"),
];

export const helpHero = {
  title: "How we can help you?",
  text: "Explore step-by-step guides, FAQs, and tutorials",
};

export const helpKeywords = ["Account Opening", "Negative Balance", "Archive Card", "Withdrawal", "Authenticator Device"];

export type HelpTopic = { title: string; glyph: GlyphName; href: string; text: string; count?: number };

const fromCategory = (id: string): HelpTopic => {
  const c = faqCategories.find((cat) => cat.id === id);
  if (!c) throw new Error(`FAQ category not found: ${id}`);
  return { title: c.title, glyph: c.glyph, href: `/faq#${c.id}`, text: c.text, count: c.items.length };
};

// Same nine topics, in the same order, as the live help center.
export const helpTopics: HelpTopic[] = [
  fromCategory("getting-started"),
  { title: "Accounts", glyph: "user", href: "/forex-trading-accounts/overview", text: "Flexible account types for every trader" },
  fromCategory("funds"),
  fromCategory("trading-knowledge"),
  fromCategory("trading-platforms"),
  { title: "Promotional Offers", glyph: "gift", href: "https://www.pipze.com/forex-promotions/overview", text: "Deposit bonus, Trade & Win, Scratch and Win and more." },
  { title: "Partnership Programs", glyph: "handshake", href: "/forex-partner-program/overview", text: "Introducing Broker, switch bonus and marketing support." },
  fromCategory("pipze"),
  fromCategory("copy-trading"),
];
