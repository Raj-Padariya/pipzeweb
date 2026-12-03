import type { FaqItem } from "@/components/inner/Faq";

// Extra copy for the deposit-bonus, scratch-and-win, refer-a-friend, reward and giveaway pages, taken from the live
// pipze.com pages. FAQ answers only restate the terms published on those pages.

/* ------------------------------------------------------------ Deposit Bonus */

export const depositBonusPlatforms = [
  { name: "Pipze Trader", text: "Well-rounded and intuitive, perfect for a quick start" },
  { name: "MetaTrader 5", text: "Technically advanced, allows trading CFDs on stocks" },
];

export const depositBonusHighlights = [
  { value: "100%", label: "Bonus on the amount you deposit" },
  { value: "$100", label: "Minimum deposit" },
  { value: "$3,000", label: "Maximum bonus cap" },
  { value: "30 days", label: "Bonus validity from deposit" },
];

export const depositBonusFaqs: FaqItem[] = [
  { q: "Who can claim the 100% Deposit Bonus?", a: "Verified clients only. KYC and email verification are mandatory to claim and retain the bonus, and only one account per client is eligible." },
  { q: "What are the minimum deposit and maximum bonus?", a: "The minimum deposit is $100 and the maximum bonus cap is $3,000." },
  { q: "Can I withdraw the bonus?", a: "Yes. The bonus is both tradable and withdrawable, but withdrawal is only possible once you have fulfilled the required trading volume." },
  { q: "How many lots do I need to trade?", a: "1 standard lot for every $2 of bonus received. For example, a $100 bonus requires 50 lots to be traded." },
  { q: "How long is the bonus valid?", a: "30 days from the date of deposit. If the required volume is not met within this period, the bonus expires and is removed." },
  { q: "Do short trades count toward the volume?", a: "No. Scalping trades closed in under 3 minutes are not counted towards the withdrawal volume." },
  { q: "When is the bonus cancelled?", a: "If your account equity drops below the deposit amount, the bonus is cancelled immediately. Multiple accounts or bonus abuse result in disqualification." },
];

/* ------------------------------------------------------------ Scratch & Win */

export const scratchCopy = {
  sampleCard: "A demo card. Real ones appear in your dashboard twice a day once your account is verified.",
  tiers: "Card values are assigned at random across four tiers.",
  conditions: "Credit is free to receive but has trading requirements attached. Here they are in full — no surprises at withdrawal time.",
  app: "Everything to do with the promotion sits on one screen in the Pipze app — no separate portal, no emails to chase.",
  faq: "If anything here conflicts with the official Terms & Conditions, the T&C take precedence.",
};

// Pipze app on the App Store, as linked from the live Scratch & Win page (Google Play is links.pipproApp).
export const pipzeAppStoreUrl = "https://apps.apple.com/in/app/proactivetech/id6819320941";

// The live page's "My Rewards" screen preview; marked illustrative there too.
export const scratchAppPreview = {
  account: "#80065",
  balances: [
    { label: "Balance", value: "$0.00" },
    { label: "Credit", value: "$5.00" },
    { label: "Equity", value: "$5.00" },
  ],
  countdown: "Unlock in 4h 42m",
  history: [
    { value: "+$5.00", expires: "Expires 21 Jul 01:30" },
    { value: "+$10.00", expires: "Expires 17 Jul 13:30" },
  ],
};

/* ----------------------------------------------------------- Refer a Friend */

export const referNote = "*Terms and conditions apply";

/* ------------------------------------------------------------ Pipze Rewards */

export const rewardHero = {
  title: "Pipze Rewards",
  text: "Reap more rewards as you trade.",
  note: "*Terms and conditions apply",
};

export const rewardRedeemText = "Choose the reward you would like to redeem with your accumulated P-Points.";

/* ----------------------------------------------------------------- Giveaway */

export const giveawayFaqs: FaqItem[] = [
  { q: "Which deposit bonus options are available?", a: "10%, 30% and 50% deposit bonus options are always available. Limited-time events may offer higher bonus amounts — up to 100%." },
  { q: "How many lots do I need to trade to withdraw a bonus?", a: "You need to trade (bonus amount) / 2 standard lots. The bonus for each deposit is a separate bonus and its volume is calculated separately." },
  { q: "When does volume start counting?", a: "From the moment the bonus is requested. Volume traded before you claim the bonus is not included, so it is advised to claim a bonus right after your deposit is credited." },
  { q: "When does the bonus move to my balance?", a: "The bonus is credited and locked until the volume requirement is met. It is then deducted from your credit and deposited into your balance; this runs every hour, daily." },
  {
    q: "What cancels a bonus?",
    a: "A bonus is cancelled if:",
    list: [
      "Your account equity becomes less than or equal to the bonus amount",
      "Your personal funds fall to or below the bonus amount after a withdrawal or internal transfer",
      "You withdraw your own funds after claiming the bonus",
    ],
    after: "Profits can be withdrawn at any time without affecting your bonus.",
  },
  { q: "Which deposits are not eligible?", a: "The bonus cannot be added to internal transfer deposits or to deposits from contests or promotions, unless stated otherwise." },
  { q: "Can I cancel a bonus?", a: "Yes, at any time. Once a deposit bonus is cancelled, it can't be reinstated." },
];
