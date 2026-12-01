// Live copy from pipze.com/forex-deposits-withdrawals/negative-balance-protection.
import type { FaqItem } from "@/components/inner/Faq";

export const negativeBalanceIntro = {
  title: "Negative balance protection",
  text: "Pipze top priority is making your trading experience great by providing negative balance protection to all our clients: Our risk management system ensures that the client cannot lose more than he initially invested. If the balance becomes negative due to Stop Out, Pipze will compensate the amount and adjust the account balance to zero.",
};

export const negativeBalanceBenefits = [
  { title: "Debt prevention", image: { file: "debt-prevention.webp", width: 216, height: 256 } },
  { title: "No losses beyond initial deposit", image: { file: "no-losses-beyond.webp", width: 300, height: 300 } },
  { title: "Resets back to zero automatically", image: { file: "resets-back-to.webp", width: 188, height: 188 } },
];

export const negativeBalanceGuarantee = [
  "Pipze guarantees that your risk is limited only to the funds you have deposited into your account.",
  "Please note that the negative balance protection does not include any debt payments from the client.",
  "Therefore, our clients are protected from losses beyond their initial deposit.",
];

// The live section ends on "preventive measures you may use:" with no list after it; kept verbatim.
export const tradeAnytime = {
  title: "Trade Anytime, Anywhere",
  paragraphs: [
    "Situations, when account balance is prone to becoming negative, might take place upon significant economical events, when sudden market movements drastically affect the value of assets. Due to high volatility and price gaps, a customer can lose his/her equity. Pipze compensates the account balance to zero.",
    "To prevent your account from meeting negative balance, here are some preventive measures you may use:",
  ],
};

export const negativeBalanceFaqs: FaqItem[] = [
  {
    q: "What is Negative Balance Protection?",
    a: "Negative Balance Protection ensures that you never lose more money than you have deposited in your trading account. It prevents your balance from going below zero, protecting you from unexpected losses.",
  },
  {
    q: "How does Negative Balance Protection work on Pipze?",
    a: "If market conditions cause your account to dip below zero, Pipze automatically resets your balance to zero, so you won’t owe anything beyond your initial deposit.",
  },
  {
    q: "Is Negative Balance Protection available for all account types?",
    a: "Yes, at Pipze, Negative Balance Protection is available on all trading accounts to keep your investments safe and limit your risk.",
  },
  {
    q: "Do I need to pay extra for Negative Balance Protection?",
    a: "No, Negative Balance Protection is offered free of charge as part of Pipze’s commitment to responsible trading and client safety.",
  },
  {
    q: "Can Negative Balance Protection prevent all trading losses?",
    a: "While it prevents your account from going negative, it does not prevent losses on trades. It simply limits your risk so you never owe more than your deposited funds.",
  },
];
