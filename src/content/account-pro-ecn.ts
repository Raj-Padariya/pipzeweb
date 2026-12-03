import type { FaqItem } from "@/components/inner/Faq";
import type { AccountPage } from "@/content/account-types";
import { accounts } from "@/content/site";

// The live /forex-trading-accounts/pro-ecn URL redirects to the home page, so the figures come from the
// live home-page "Pro" account card (mirrored in site.ts `accounts`) and the copy from the live overview pages.
const proSpecs: [string, string][] = accounts.find((account) => account.name === "Pro")?.specs ?? [];
const spec = (label: string) => proSpecs.find(([key]) => key === label)?.[1] ?? "";

export type ProEcnPage = Omit<AccountPage, "slug"> & { specs: [string, string][] };

const faqs: FaqItem[] = [
  { q: "Who is the Pro ECN account for?", a: "For professional traders and money managers who trade large volumes." },
  { q: "What is the minimum deposit for the Pro ECN account?", a: `The minimum deposit is ${spec("Minimum Deposits")}.` },
  { q: "What spreads and commission apply?", a: `Spreads from ${spec("Spread")} pips, with ${spec("Commission").toLowerCase()}.` },
  { q: "What is the maximum leverage?", a: `Maximum leverage on the Pro ECN account is ${spec("Maximum Leverage")}.` },
  { q: "Which instruments can I trade?", a: `${spec("Instruments")}.` },
  {
    q: "What are the lot sizes and position limits?",
    a: "",
    list: [
      `Minimum lot size: ${spec("Minimum Lot Size")}`,
      `Maximum lot size: ${spec("Maximum Lot Size")}`,
      `Max open positions: ${spec("Max Open Positions")}`,
    ],
  },
  {
    q: "What are the margin call and stop out levels?",
    a: "",
    list: [`Margin call: ${spec("Margin Call")}`, `Stop out level: ${spec("Stop Out Level")}`, `Hedged margin: ${spec("Hedged Margin")}`],
  },
  { q: "Is a swap-free option available?", a: `Swap-free option: ${spec("Swap-Free Option")}.` },
];

export const proEcnPage: ProEcnPage = {
  href: "/forex-trading-accounts/pro-ecn",
  tab: "Pro ECN",
  title: "Pro ECN Account",
  heroText: "For professional traders and money managers who trade large volumes.",
  stats: [
    { value: spec("Spread"), label: "spreads from" },
    { value: spec("Minimum Deposits"), label: "minimum deposit" },
    { value: spec("Maximum Leverage"), label: "maximum leverage" },
  ],
  whatIsTitle: "What is a Pro ECN Trading Account?",
  whatIs: [
    "The Pipze Pro account is built for professional traders and money managers who trade large volumes. Trade with top forex brokers offering spreads from 0.8 pips — with no commission.",
    "Orders are filled with instant or market execution on MT5, with up to 1:500 leverage across Forex, Metals, Energies, Indices and Shares. Start trading from just 0.01 lot per trade, with unlimited open positions.",
  ],
  advantagesTitle: "Advantage of Pipze Pro ECN Account",
  advantages: [
    {
      title: "Spreads from 0.8 pips with no commission",
      paragraphs: [
        "Trade with top forex brokers offering spreads from 0.8 pips.",
        "Stay in control with transparent pricing and commissions on all trading accounts.",
      ],
      art: "spreads",
    },
    {
      title: "Instant and market execution",
      paragraphs: [
        "Benefit from real-time execution with minimal slippage and latency.",
        "Optimise your trading performance and reduce slippage with Pipze's cutting-edge technology.",
      ],
      art: "execution",
    },
    {
      title: "Desktop & mobile platforms",
      paragraphs: ["Respond instantly to market news and trade anywhere, anytime using our diverse platforms (MT5)."],
      art: "devices",
    },
    {
      title: "Expert Advisors (EA)",
      paragraphs: ["Effortlessly integrate your expert advisors with our MT5 platforms for automated trading."],
      art: "experts",
    },
  ],
  spreadsTitle: "Experience Our PRO Based Tight Spreads Today",
  faqs,
  specs: proSpecs,
};
