// Live copy from pipze.com/forex-deposits-withdrawals ("Phillipines" typo fixed).
import type { MethodBrand } from "@/components/inner/FundingFeesArt";

export type FundingMethod = {
  name: string;
  brand: MethodBrand;
  minimum: string;
  commission: string;
  execution: string;
  kind: "wallet" | "crypto" | "card" | "local";
  requiresVerification?: boolean;
};

export const depositHero = {
  eyebrow: "Trading Support",
  title: "How to Deposit Funds to Your Trading Account",
  text: "Make a deposit via your preferred funding method to start your trading journey. Quick and seamless deposits on our Pipze App available.",
};

export const fundingMethods: FundingMethod[] = [
  { name: "Neteller", brand: { mark: "N", color: "#6a9a2f" }, minimum: "50.00 EUR", commission: "Free", execution: "Instant", kind: "wallet" },
  { name: "Skrill", brand: { mark: "S", color: "#862165" }, minimum: "50.00 USD", commission: "Free", execution: "Instant", kind: "wallet" },
  { name: "Litecoin", brand: { mark: "Ł", color: "#345d9d" }, minimum: "0.30 LTC", commission: "Free", execution: "3–30 minutes", kind: "crypto" },
  { name: "Dogecoin", brand: { mark: "Ð", color: "#b5962c" }, minimum: "230.00 DOGE", commission: "Free", execution: "3–30 minutes", kind: "crypto" },
  { name: "USDT (ERC20)", brand: { image: "/images/award-2.webp" }, minimum: "50.00 USDTE", commission: "Free", execution: "3–30 minutes", kind: "crypto" },
  { name: "USDT (TRC20)", brand: { image: "/images/award-2.webp" }, minimum: "50.00 USDTT", commission: "Free", execution: "3–30 minutes", kind: "crypto" },
  { name: "Ethereum", brand: { image: "/images/award-1.webp" }, minimum: "0.020 ETH", commission: "Free", execution: "3–30 minutes", kind: "crypto" },
  { name: "Bitcoin", brand: { mark: "₿", color: "#e8850f" }, minimum: "0.000370 BTC", commission: "Free", execution: "3–30 minutes", kind: "crypto" },
  { name: "MasterCard", brand: { image: "/images/award-3.webp" }, minimum: "50.00 EUR", commission: "Free", execution: "Instant", kind: "card", requiresVerification: true },
];

// Payment options page: same rows plus UPI and Bank Transfer. The live page lists Bitcoin at "0.0037 BTC" here (overview says 0.000370).
export const paymentOptionMethods: FundingMethod[] = [
  ...fundingMethods.map((m) => (m.name === "Bitcoin" ? { ...m, minimum: "0.0037 BTC" } : m)),
  { name: "UPI", brand: { mark: "UPI", color: "#097939" }, minimum: "100 USD", commission: "Free", execution: "3–30 minutes", kind: "local" },
  { name: "Bank Transfer", brand: { glyph: "bank" }, minimum: "100 USD", commission: "Free", execution: "3–30 minutes", kind: "local" },
];

export const withdrawalInfo = {
  eyebrow: "Corporate Journey",
  title: "How to Make Withdrawal?",
  text: "Navigate and withdraw your funds from the Pipze client portal or app. Select from our array of convenient withdrawal options that cater to all client preferences, regardless of your location worldwide.",
  note: "Please note: It is the client’s responsibility to ensure there are sufficient funds available for the withdrawal request to be processed. Failing to maintain sufficient balance in the account may result in the rejection of the withdrawal request.",
  cta: "More FAQs on Withdraws",
};

export const tradingHoursInfo = {
  eyebrow: "Corporate Journey",
  title: "What are Pipze Trading Hours?",
  text: "With round the clock trading, you can trade all our instruments 24/7, whether you are from Thailand, Philippines, or beyond. Check out our trading times for various instruments here.",
  note: "*Trading on some instruments like digital coin is available throughout the week, even during weekends. Please check timings for individual instruments before you start trading.",
  cta: "All Instruments",
};

export const secureFunding = {
  eyebrow: "Forex Trading with Copy Trading",
  title: "Secure Deposits & Withdrawals with Pipze",
  subtitle: "Your Funds, Fully Protected — Always.",
  paragraphs: [
    "At Pipze, we understand that when it comes to your money, trust is everything. That’s why we’ve built a secure, transparent, and efficient system for both depositing funds into your trading account and withdrawing your profits — so you can focus on trading, while we handle the safety of your transactions.",
    "Whether you're a beginner or an experienced trader, you deserve the peace of mind that your money is handled with the highest level of security and integrity.",
  ],
};

export const fundingTestimonials = [
  {
    quote: "Pipze changed the way I trade. The spreads are tight, execution is instant, and withdrawals are actually fast. This is the broker I was looking for.",
    name: "Arjun M.",
    role: "Retail Trader, India",
  },
  {
    quote: "As a crypto-focused trader, I love that Pipze allows crypto deposits with zero fees. The platform is smooth and the support is always there when I need it.",
    name: "Chloe B.",
    role: "Crypto Analyst, South Africa",
  },
  {
    quote: "I’ve tried many platforms, but Pipze’s bonus structure and user interface are miles ahead. I got my 50% deposit bonus instantly and withdrew profit without issues.",
    name: "Kareem S.",
    role: "FX Scalper, UAE",
  },
];
