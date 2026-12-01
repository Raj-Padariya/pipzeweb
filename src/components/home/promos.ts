import { links } from "@/content/site";

export type Promo = {
  id: string;
  tab: string;
  tag: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  tone: string;
  image?: string;
  figure?: string;
};

export const promos: Promo[] = [
  {
    id: "app",
    tab: "PipPro App",
    tag: "New",
    title: "PipPro Android app is live",
    text: "Trade the markets from your phone with Pipze.",
    cta: "Get the app",
    href: links.pipproApp,
    tone: "from-brand-600 via-brand-800 to-brand-950",
    image: "/images/pippro-app-icon.svg",
  },
  {
    id: "bonus",
    tab: "Deposit Bonus",
    tag: "Bonus",
    title: "50% Deposit Bonus",
    text: "Up to $40,000* tradable & withdrawable.",
    cta: "Claim now",
    href: links.depositBonus,
    tone: "from-[#4a2a0a] via-brand-900 to-brand-950",
    figure: "50%",
  },
  {
    id: "trade-win",
    tab: "Trade & Win",
    tag: "Rewards",
    title: "Trade & Win",
    text: "Trade lots and unlock trips to Thailand and Goa, vouchers and Pipze merchandise.",
    cta: "See the prizes",
    href: links.tradeAndWin,
    tone: "from-brand-700 via-brand-900 to-brand-950",
    image: "/images/prize-thailand.png",
  },
  {
    id: "scratch",
    tab: "Scratch & Win",
    tag: "Promotion",
    title: "Scratch & Win",
    text: "Scratch your card and reveal your reward.",
    cta: "Play now",
    href: links.scratchAndWin,
    tone: "from-brand-500 via-brand-800 to-brand-950",
    image: "/images/scratch-win.png",
  },
];
