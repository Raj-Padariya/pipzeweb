import type { LegalDoc } from "./types";

export const kycPolicy: LegalDoc = {
  slug: "kyc-policy",
  title: "KYC Policy",
  summary: "Know Your Customer identification and verification procedures",
  sections: [
    {
      id: "kyc-overview",
      heading: "KYC Policy Overview",
      blocks: [
        "Know your customer policies have become increasingly important worldwide lately, especially among banks and other financial institutions, in order to prevent identity theft, money laundering, financial fraud and terrorist activity.",
        { h: "Why KYC is Important" },
        { list: ["Prevent Identity Theft", "Combat Money Laundering", "Stop Financial Fraud", "Prevent Terrorist Activity"] },
      ],
    },
    {
      id: "prevention",
      heading: "Prevention Measures",
      blocks: [
        "Pipze Market Limited aims to ensure the integrity of any sensitive data it obtains, such as your account information and the transactions you make, using a variety of security measures and fraud controls. Securing your electronic transactions requires us to be provided with certain data from you, including your preferred deposit method.",
        { h: "Our Security Features" },
        "We implement comprehensive security measures to protect your data and transactions",
        {
          terms: [
            ["Data Encryption", "All sensitive data is encrypted using industry-standard protocols"],
            ["Fraud Controls", "Advanced fraud detection systems monitor all transactions"],
            ["Identity Verification", "Multi-layered verification process for all customers"],
          ],
        },
      ],
    },
    {
      id: "required-documents",
      heading: "Required Documents",
      blocks: [
        "When you deposit funds we will require the following documents:",
        {
          terms: [
            ["Valid Passport", "A copy of your valid passport with the signature page"],
            [
              "Credit Card Copies",
              "Copies of your credit cards, used to make the deposit (Front side with only the 4 last digits visible, back side with the CVV covered).",
            ],
            ["Utility Bill", "A copy of a recent utility bill in your name and address"],
            ["Purchase History", "A signed purchase history of your online transactions"],
          ],
        },
      ],
    },
    {
      id: "timing",
      heading: "When Do I Need to Provide These Documents?",
      blocks: [
        "We highly appreciate you taking the time to provide us with all the necessary documents as soon as you can, in order to avoid any delays in processing your transactions. We require the receipt of all the necessary documents prior to making any cash transactions to your benefit.",
        { h: "Important Notes" },
        {
          list: [
            "Some circumstances may require us to request these documents before allowing any other activities in your account, such as deposits or trades.",
            "Please note that if we will not receive the required documents on file, your pending withdrawals will be cancelled and credited back to your trading account.",
            "We will notify you on such event via our system.",
          ],
        },
      ],
    },
    {
      id: "security",
      heading: "How Do I Know My Documents Are Safe With You?",
      blocks: [
        "Pipze Market Limited holds the security of documentation at highest priority, and treats all documents it receives with utmost respect and confidentiality. All files we obtain are fully protected using the highest level possible of encryption at every step of the review process.",
        { h: "Our Security Measures" },
        { list: ["Highest Level Encryption", "Confidentiality Protection", "Secure Review Process", "Priority Security Standards"] },
        "We thank you for your cooperation in helping us make Pipze Market Limited a safer place to trade.",
      ],
    },
    {
      id: "contact",
      heading: "Contact Support",
      blocks: [
        "If you have any questions about our KYC policy or need assistance with document submission, please don't hesitate to contact our customer support:",
        { terms: [["Email Support", "support@pipze.com — For KYC policy inquiries and document assistance"]] },
      ],
    },
  ],
};
