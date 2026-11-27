// Live copy from pipze.com/forex-deposits-withdrawals/payment-options.
import type { FaqItem } from "@/components/inner/Faq";

export const paymentPromos = [
  { label: "Easy transfers", title: "Convenient payment methods on board", cta: "Make a Deposit", href: "login" },
  { label: "Perfect rates", title: "Converting currencies as it's best for you", cta: "Calculate Online", href: "#conversion" },
  { label: "Boost for each deposit", title: "50% bonus increases your deposit by half", cta: "Find Out More", href: "bonus" },
] as const;

// CoinGecko ids and the live page's fallback USD rates, used when the API is unreachable.
export const cryptoDepositOptions = [
  { id: "usdt-erc20", name: "USDT (ERC20)", symbol: "USDT", apiId: "tether", fallbackRate: 1 },
  { id: "usdt-trc20", name: "USDT (TRC20)", symbol: "USDT", apiId: "tether", fallbackRate: 1 },
  { id: "btc", name: "Bitcoin (BTC)", symbol: "BTC", apiId: "bitcoin", fallbackRate: 60750 },
  { id: "eth", name: "Ethereum (ETH)", symbol: "ETH", apiId: "ethereum", fallbackRate: 3250 },
  { id: "ltc", name: "Litecoin (LTC)", symbol: "LTC", apiId: "litecoin", fallbackRate: 107.12 },
  { id: "doge", name: "Dogecoin (DOGE)", symbol: "DOGE", apiId: "dogecoin", fallbackRate: 0.12 },
] as const;

// The live section repeats the Swap-Free account copy under this heading; kept verbatim.
export const localBanks = {
  title: "Your favourite local banks—just around the corner",
  text: "Pipze also offers Swap-Free (Swap-Free) Accounts for traders who follow Shariah principles. These accounts do not incur or earn any interest on overnight positions, and are fully compliant with Swap-Free finance guidelines.",
};

export const paymentOptionsFaqs: FaqItem[] = [
  {
    q: "Why are there no charges for deposits or withdrawals?",
    a: "At Pipze, we believe in keeping trading fair, transparent, and accessible for everyone. That’s why we don’t charge any fees for deposits or withdrawals. We cover all transaction processing costs so that you receive or withdraw the full amount — without deductions, hidden charges, or commissions.",
    after: "Our goal is to let you focus on your trading, while we take care of the rest — securely and cost-free.",
  },
  {
    q: "Deposit & Withdrawal Methods Available in Pipze",
    a: "",
    groups: [
      {
        title: "Deposits:",
        list: ["UPI (Google Pay, PhonePe, Paytm) – Instant", "Bank Transfer (IMPS, NEFT, RTGS)", "Debit/Credit Cards", "E-wallets", "Crypto, Skrill, Neteller (where supported)"],
      },
      {
        title: "Withdrawals:",
        list: ["UPI / Bank Transfer – Within hours (max 24 hrs)", "E-wallets / Cards – Fast, usually same day", "Crypto / Skrill / Neteller – Within minutes"],
      },
    ],
    after: "Secure & fast · No fees · 24/7 support",
  },
  {
    q: "Which deposit and withdrawal methods are available in Pipze?",
    a: "At Pipze, we provide a wide range of secure, versatile, and convenient deposit and withdrawal options tailored to your region. Here’s a breakdown to help you choose what suits you best:",
    groups: [
      {
        title: "Steps to Deposit:",
        list: [
          "Log in to your Pipze account.",
          "Go to the \"Deposit\" section.",
          "Choose a payment method (UPI, Bank Transfer, Card, etc.).",
          "Enter the deposit amount.",
          "Complete the payment via the secure gateway.",
          "Funds will be credited instantly or within a few minutes.",
        ],
      },
    ],
    after: "No deposit fees · Real-time confirmation. Need help? Our 24/7 support is here for you.",
  },
  {
    q: "How to Withdraw a Trading Profit on Pipze",
    a: "Withdrawing your profits from Pipze is easy, secure, and fast. Follow these steps:",
    groups: [
      {
        title: "Step-by-Step Guide:",
        list: [
          "Log in to your Pipze account.",
          "Go to the \"Withdraw\" section in your dashboard.",
          "Select your preferred withdrawal method (UPI, Bank Transfer, Wallet, etc.).",
          "Enter the withdrawal amount.",
          "Confirm the request.",
        ],
      },
    ],
  },
  {
    q: "How Quick Are Deposits and Withdrawals with Pipze?",
    a: "At Pipze, the speed of deposits and withdrawals depends on your chosen payment method, but typically:",
    list: [
      "Deposits: Instant to a few hours (via UPI, bank transfer, cards, e-wallets, or crypto)",
      "Withdrawals: Usually processed within 1 to 3 hours for e-wallets and crypto; bank transfers may take 2 to 10 business days depending on the bank",
    ],
  },
];
