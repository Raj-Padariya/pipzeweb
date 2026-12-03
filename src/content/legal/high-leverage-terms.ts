import type { LegalDoc } from "./types";

export const highLeverageTerms: LegalDoc = {
  slug: "high-leverage-terms",
  title: "High Leverage (up to 1:1000) — Eligibility & Terms",
  summary:
    "Pipze offers leverage of up to 1:1000 to eligible clients. Higher leverage increases both profit potential and risk, so access is subject to the eligibility conditions and risk-management terms set out below.",
  lastUpdated: "June 22, 2026",
  sections: [
    {
      id: "eligibility",
      heading: "1:1000 Leverage Eligibility",
      blocks: [
        "Clients may qualify for leverage up to 1:1000 provided that all of the following conditions are met:",
        {
          terms: [
            ["Account Equity", "Must be below USD 5,000."],
            ["Closed Orders", "The client must have closed at least 10 orders (excluding pending orders)."],
            [
              "Traded Volume",
              "The client must have traded a minimum total volume of 5 standard lots (or 500 cent lots) across all real trading accounts within the same Personal Area.",
            ],
            ["Compliance", "The account must remain in full compliance with all trading, operational, verification and risk-management requirements set by the Broker."],
          ],
        },
        {
          title: "Important Note",
          note: "The Broker reserves the right to review eligibility requirements at any time. If any requirement is no longer met, the maximum available leverage may be reduced automatically without prior notice.",
        },
        "Eligibility for 1:1000 leverage does not guarantee permanent access. The Broker may reduce leverage in line with its risk-management policies, market conditions, regulatory obligations, or other operational requirements.",
      ],
    },
    {
      id: "terms",
      heading: "Leverage Terms & Conditions",
      blocks: [
        "To maintain fair trading conditions, market stability, liquidity management and effective risk control, the Broker reserves the right to modify leverage, margin requirements, trading conditions and risk parameters at any time. Leverage may be reduced, margin requirements increased, or additional restrictions applied under (but not limited to) the circumstances below.",
      ],
    },
    {
      id: "news",
      heading: "Economic news and market events",
      blocks: [
        "Leverage restrictions may apply before, during and after major economic announcements, including:",
        {
          list: [
            "Non-Farm Payrolls (NFP)",
            "CPI and inflation reports",
            "GDP releases",
            "Employment reports",
            "Interest rate decisions",
            "Central bank meetings",
            "FOMC announcements",
            "Elections",
            "Geopolitical developments",
            "Other market-moving events",
          ],
        },
        "The timing, duration and extent of any restrictions are determined solely by the Broker.",
      ],
    },
    {
      id: "weekend",
      heading: "Market opening, closing and weekend risk",
      blocks: [
        "Restrictions may apply during daily rollovers, weekly close, weekly reopening, public holidays, reduced-liquidity sessions and special trading schedules. These measures reduce risks from market gaps, abnormal spreads and sudden price movements.",
      ],
    },
    {
      id: "volatility",
      heading: "High volatility and abnormal market conditions",
      blocks: [
        "The Broker may reduce leverage during:",
        {
          list: [
            "Extreme volatility",
            "Flash crashes",
            "Sharp market gaps",
            "Low liquidity conditions",
            "Trading halts",
            "Exchange disruptions",
            "Political instability",
            "Economic emergencies",
            "Technical failures",
            "Force majeure events",
          ],
        },
      ],
    },
    {
      id: "exposure",
      heading: "Large position and exposure risk",
      blocks: [
        "The Broker may reduce leverage, increase margin, or impose restrictions where an account:",
        {
          list: [
            "Maintains large open positions.",
            "Holds significant exposure on a single instrument.",
            "Holds significant exposure across multiple instruments.",
            "Creates elevated risk to the Broker or liquidity providers.",
            "Shows trading activity that may threaten market stability.",
          ],
        },
        "No fixed position size, volume threshold or exposure limit is guaranteed. Such restrictions may be applied at the Broker's sole discretion.",
      ],
    },
    {
      id: "instrument",
      heading: "Instrument-specific restrictions",
      blocks: [
        "Different leverage limits may apply to Forex, Precious Metals, Indices, Energies, Stocks, Cryptocurrencies, Commodities and Exotic Currency Pairs. Certain instruments may carry fixed margin requirements regardless of the account leverage setting.",
      ],
    },
    {
      id: "regulatory",
      heading: "Regulatory restrictions",
      blocks: ["Leverage availability may vary depending on country of residence, regulatory requirements, applicable laws and the account registration entity."],
    },
    {
      id: "rights",
      heading: "Broker's rights",
      blocks: [
        "The Broker reserves the absolute right, at its sole discretion and without prior notice, to reduce or increase leverage, increase margin requirements, restrict trading activity, limit position sizes, restrict specific instruments, modify leverage schedules, and apply additional risk-management measures — for individual accounts, groups of accounts, instruments, trading strategies, or all clients collectively. Such actions may be taken to protect clients, liquidity providers, market integrity, regulatory compliance, trading infrastructure, or the Broker's financial stability.",
      ],
    },
    {
      id: "abuse",
      heading: "Abuse prevention and prohibited trading activity",
      blocks: [
        "The Broker may reduce leverage, increase margin, restrict trading, limit position sizes or apply additional controls where activity is deemed abusive, excessive-risk, disruptive or contrary to fair market practice. Such activity may include, but is not limited to:",
        {
          list: [
            "Latency arbitrage",
            "Arbitrage trading strategies",
            "Toxic order flow",
            "Market manipulation",
            "Quote manipulation",
            "Platform abuse",
            "System exploitation",
            "High-frequency trading creating excessive risk",
            "Practices harming liquidity providers or market integrity",
          ],
        },
        "The determination of such activity is made solely at the Broker's discretion.",
      ],
    },
    {
      id: "notice",
      heading: "No prior notice requirement",
      blocks: [
        "Unless otherwise required by applicable law or regulation, the Broker is not obligated to provide advance notice before changing leverage levels, margin requirements, trading conditions, position limits, instrument restrictions, risk-management measures, exposure limits or account-specific restrictions. Such changes may take effect immediately whenever deemed necessary for risk management, operational, regulatory, liquidity or market-protection purposes.",
        {
          title: "Risk Warning",
          note: "Trading with leverage involves substantial risk and may result in significant losses. Clients acknowledge that leverage levels, margin requirements and trading conditions may change at any time as part of the Broker's risk-management procedures.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact Support",
      blocks: [
        "If you have any questions about our High Leverage Terms or eligibility conditions, please don't hesitate to contact our customer support:",
        { terms: [["Email Support", "support@pipze.com — For leverage policy inquiries and account review"]] },
      ],
    },
  ],
};
