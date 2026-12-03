// Live copy from pipze.com/forex-deposits-withdrawals/funds-security.

export const fundsSecurityIntro =
  "At Pipze, the security of your funds is our top priority. We keep all client deposits in segregated accounts, separate from company operational funds, ensuring your money is always safe. Using advanced encryption technology and secure payment gateways, we protect your transactions from unauthorized access. Our platform complies with strict regulatory standards to provide transparency and trust. Additionally, Pipze employs multi-layered security measures such as two-factor authentication and regular system audits. These safeguards minimize the risk of fraud or hacking. With Pipze, you can trade confidently, knowing your funds are protected by industry-leading security protocols. Your peace of mind is our commitment.";

export type SecurityLayer = {
  id: string;
  short: string;
  title: string;
  text: string;
};

export const accountLayers: SecurityLayer[] = [
  {
    id: "segregated-accounts",
    short: "Segregated accounts",
    title: "Segregated accounts",
    text: "In accordance with international regulation standards, we use separate accounts to keep our traders' funds segregated from the company's balance sheets. This keeps your funds secure and untouched.",
  },
  {
    id: "ssl-protected",
    short: "SSL encryption",
    title: "SSL-protected personal area",
    text: "We use highly secure technology to protect your personal data and financial transactions. SSL-secured profile will keep your data safe and inaccessible to any third parties thanks to strong encryption.",
  },
  {
    id: "account-verification",
    short: "Account verification",
    title: "Account verification",
    text: "We recommend you verify your account by submitting a scan of your personal ID and address proof. This measure will make sure your transactions are authorised and secure.",
  },
];

export const transactionLayers: SecurityLayer[] = [
  {
    id: "secure-withdrawal-rules",
    short: "Withdrawal rules",
    title: "Secure withdrawal rules",
    text: "Since withdrawal from a real account becomes available only after email confirmation, only you can access your funds. It is also required that you use the same payment details for deposits and withdrawals. Thus, under no circumstances can we transfer your withdrawal to an unauthorised third party.",
  },
  {
    id: "3d-secure",
    short: "3D Secure Visa",
    title: "3D Secure Visa authentication",
    text: "We apply the 3D Secure technology when processing credit and debit cards. This technology makes all Visa transactions transparent and safe.",
  },
  {
    id: "advanced-protection",
    short: "24/7 monitoring",
    title: "Advanced protection",
    text: "Our technical environment is monitored 24/7 by a dedicated team of professional security engineers and technical specialists. They have developed and maintain top level protection, so any data loss, damage, or other technical issues are highly unlikely.",
  },
];

export const securityLayers = [...accountLayers, ...transactionLayers];

// The live eyebrow "Forex Trading with Copy Trading" doesn't match this section; kept verbatim.
export const secureTransfers = {
  eyebrow: "Forex Trading with Copy Trading",
  title: "Secure Deposits & Withdrawals with Pipze",
  tagline: "Your Funds, Fully Protected — Always.",
  paragraphs: [
    "At Pipze, we understand that when it comes to your money, trust is everything. That’s why we’ve built a secure, transparent, and efficient system for both depositing funds into your trading account and withdrawing your profits — so you can focus on trading, while we handle the safety of your transactions.",
    "Whether you're a beginner or an experienced trader, you deserve the peace of mind that your money is handled with the highest level of security and integrity.",
  ],
};
