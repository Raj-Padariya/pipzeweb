// Live copy from pipze.com/forex-deposits-withdrawals ("Phillipines" typo fixed).

export type FundingMethod = {
  name: string;
  // Bank Transfer has no logo on the live page; it renders as text.
  logo?: { file: string; width: number; height: number };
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
  { name: "Neteller", logo: { file: "neteller.webp", width: 99, height: 18 }, minimum: "50.00 EUR", commission: "Free", execution: "Instant", kind: "wallet" },
  { name: "Skrill", logo: { file: "skrill.webp", width: 62, height: 22 }, minimum: "50.00 USD", commission: "Free", execution: "Instant", kind: "wallet" },
  { name: "Litecoin", logo: { file: "litecoin.webp", width: 173, height: 64 }, minimum: "0.30 LTC", commission: "Free", execution: "3–30 minutes", kind: "crypto" },
  { name: "Dogecoin", logo: { file: "dogecoin.webp", width: 194, height: 64 }, minimum: "230.00 DOGE", commission: "Free", execution: "3–30 minutes", kind: "crypto" },
  { name: "USDT (ERC20)", logo: { file: "erc.webp", width: 265, height: 64 }, minimum: "50.00 USDTE", commission: "Free", execution: "3–30 minutes", kind: "crypto" },
  { name: "USDT (TRC20)", logo: { file: "trc.webp", width: 264, height: 64 }, minimum: "50.00 USDTT", commission: "Free", execution: "3–30 minutes", kind: "crypto" },
  { name: "Ethereum", logo: { file: "ethe.webp", width: 197, height: 64 }, minimum: "0.020 ETH", commission: "Free", execution: "3–30 minutes", kind: "crypto" },
  { name: "Bitcoin", logo: { file: "bitcoin.webp", width: 184, height: 40 }, minimum: "0.000370 BTC", commission: "Free", execution: "3–30 minutes", kind: "crypto" },
  { name: "MasterCard", logo: { file: "mastercard.webp", width: 280, height: 80 }, minimum: "50.00 EUR", commission: "Free", execution: "Instant", kind: "card", requiresVerification: true },
];

// Payment options page: same rows plus UPI and Bank Transfer. The live page lists Bitcoin at "0.0037 BTC" here (overview says 0.000370).
export const paymentOptionMethods: FundingMethod[] = [
  ...fundingMethods.map((m) => (m.name === "Bitcoin" ? { ...m, minimum: "0.0037 BTC" } : m)),
  { name: "UPI", logo: { file: "upi.webp", width: 763, height: 360 }, minimum: "100 USD", commission: "Free", execution: "3–30 minutes", kind: "local" },
  { name: "Bank Transfer", minimum: "100 USD", commission: "Free", execution: "3–30 minutes", kind: "local" },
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
