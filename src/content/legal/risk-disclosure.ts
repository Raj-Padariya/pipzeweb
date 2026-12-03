import type { LegalDoc } from "./types";

export const riskDisclosure: LegalDoc = {
  slug: "risk-disclosure",
  title: "Risk Disclosure",
  summary: "Comprehensive risk warnings for trading activities",
  sections: [
    {
      id: "risk-warning",
      heading: "Risk Warning",
      blocks: [
        {
          title: "Critical Risk Warning",
          note: "IMPORTANT: Trading in financial instruments involves substantial risk and may not be suitable for all investors. You can lose some or all of your invested capital. Please ensure you understand the risks involved and seek independent advice if necessary.",
        },
      ],
    },
    {
      id: "risk-statement",
      heading: "Risk Statement",
      blocks: [
        "An investment in derivatives may mean investors may lose an amount even greater than their original investment. Anyone wishing to invest in any of the products mentioned here should seek their own financial or professional advice.",
        { list: ["Derivatives can result in losses greater than original investment", "Seek independent financial or professional advice"] },
      ],
    },
    {
      id: "investment-risks",
      heading: "Investment Risks",
      blocks: [
        "Trading of securities, forex, stock market, commodities, options and futures may not be suitable for everyone and involves the risk of losing part or all of your money.",
        { h: "Market Risks" },
        {
          list: [
            "Securities: Stock market volatility and company performance",
            "Forex: Currency exchange rate fluctuations",
            "Commodities: Supply and demand variations",
            "Options & Futures: Complex derivative instruments",
          ],
        },
        { h: "Risk Factors" },
        {
          list: [
            "Potential loss of entire investment",
            "Market volatility and unpredictability",
            "Economic and political factors",
            "Leverage and margin requirements",
          ],
        },
      ],
    },
    {
      id: "trading-risks",
      heading: "Trading Risks",
      blocks: [
        "Trading in the financial markets has large potential rewards, but also large potential risk. You must be aware of the risks and be willing to accept them in order to invest in the markets.",
        {
          terms: [
            ["Capital Risk", "Don't invest and trade with money which you can't afford to lose."],
            [
              "Geographic Restrictions",
              "Forex Trading are not allowed in some countries, before investing your money, make sure whether your country is allowing this or not.",
            ],
            [
              "Professional Advice",
              "You are strongly advised to obtain independent financial, legal and tax advice before proceeding with any currency or spot metals trade.",
            ],
          ],
        },
        {
          title: "Important Notice",
          note: "Nothing in this site should be read or construed as constituting advice on the part of Pipze Market Limited or any of its affiliates, directors, officers or employees.",
        },
      ],
    },
    {
      id: "restricted-regions",
      heading: "Restricted Regions",
      blocks: [
        "Pipze Market Limited does not provide services for citizens/residents of certain countries and regions.",
        { h: "Restricted Countries:" },
        { list: ["United States", "Cuba", "Iraq", "Myanmar", "North Korea", "Sudan"] },
        {
          title: "Legal Notice",
          note: "The services of Pipze Market Limited are not intended for distribution to, or use by, any person in any country or jurisdiction where such distribution or use would be contrary to local law or regulation.",
        },
      ],
    },
    {
      id: "disclaimer",
      heading: "Disclaimer",
      blocks: [
        {
          terms: [
            [
              "MT5 Trading Platform",
              "Pipze Market Limited is offering MT5 Trading Platforms powered by Metaquotes, but Metaquotes is not responsible for any issues related to Pipze Market Limited' offerings or business practices.",
            ],
          ],
        },
        {
          title: "Complaints & Concerns",
          note: "For any complaints or concerns about Pipze Market Limited' services, please get in touch with Pipze Market Limited directly using the channels outlined in this policy.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact Support",
      blocks: [
        "If you have questions about this risk disclosure or need clarification on any risks, please contact us:",
        {
          terms: [
            ["Email Support", "support@pipze.com — For risk disclosure inquiries"],
            ["Phone Support", "+1 7195639171 — Direct line for urgent matters"],
            ["Registered Office", "Ground Floor, The Sotheby Building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia — Our official registered address"],
          ],
        },
      ],
    },
  ],
};
