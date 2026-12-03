// Full text of the live pipze.com promotion terms pages, structured for the long-form terms layout.

export type TermsBlock =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[]; ordered?: boolean }
  | { kind: "table"; head?: string[]; rows: string[][] }
  | { kind: "note"; title: string; text: string; tone?: "info" | "warn" }
  | { kind: "facts"; items: { label: string; value: string }[] }
  | { kind: "steps"; items: { title: string; text: string }[] }
  | { kind: "subhead"; text: string };

export type TermsSection = { id: string; title: string; blocks: TermsBlock[] };

export type TermsDoc = {
  slug: string;
  crumb: string;
  eyebrow: string;
  title: string;
  intro: string;
  /** Key facts shown in the hero aside. */
  summary: { label: string; value: string }[];
  /** Issuer card shown above the clauses. */
  issuer?: { title: string; subtitle: string; facts: { label: string; value: string }[] };
  preface?: TermsBlock;
  sections: TermsSection[];
  footer: string;
  back: { label: string; href: string };
};

const pipzeRegistration = [
  { label: "Registration", value: "International Business Company, Saint Lucia" },
  { label: "Registration number", value: "2025-00182" },
  { label: "Website", value: "www.pipze.com" },
];

export const scratchWinTerms: TermsDoc = {
  slug: "scratch-and-win-terms",
  crumb: "Scratch & Win Terms",
  eyebrow: "Terms & Conditions",
  title: "Scratch & Win Promotion",
  intro: "Participation in the Promotion constitutes unconditional acceptance of these Terms & Conditions.",
  summary: [
    { label: "Cards per day", value: "2" },
    { label: "Lot requirement", value: "6 lots" },
    { label: "Max retained", value: "USD 30" },
    { label: "Min deposit", value: "USD 100" },
  ],
  sections: [
    {
      id: "overview",
      title: "Overview",
      blocks: [
        {
          kind: "p",
          text: 'The Pipze Scratch & Win Promotion ("Promotion") is a limited-time trading incentive offered exclusively to eligible registered clients of Pipze. The Promotion rewards active traders with daily scratch cards that unlock real trading credit, subject to the conditions set out herein. Participation in the Promotion constitutes unconditional acceptance of these Terms & Conditions.',
        },
      ],
    },
    {
      id: "eligibility",
      title: "Eligibility",
      blocks: [
        {
          kind: "list",
          items: [
            "The Promotion is open to all fully verified (KYC-approved) Pipze clients with an active live trading account.",
            "Clients must have a minimum account balance as stipulated by Pipze at the time of participation.",
            "Clients must make a minimum deposit of USD 100.00 (or equivalent) in their live trading account to participate.",
            "Employees, agents, or affiliates of Pipze and their immediate family members are ineligible.",
            "Pipze reserves the right to exclude any client from the Promotion at its sole discretion.",
          ],
        },
      ],
    },
    {
      id: "distribution",
      title: "Scratch Card Distribution",
      blocks: [
        { kind: "p", text: "Scratch cards are distributed automatically to eligible accounts on the following schedule (all times in Dubai Time - GST / UTC+4):" },
        {
          kind: "table",
          head: ["Release", "Time", "Cards"],
          rows: [
            ["Morning Release", "08:00 GST", "1 Scratch Card"],
            ["Evening Release", "20:00 GST", "1 Scratch Card"],
            ["Daily Total", "-", "2 Scratch Cards / Day"],
            ["Promotion Total", "Over full campaign period", "60 Scratch Cards"],
          ],
        },
        { kind: "note", title: "Note", text: "Cards not scratched within 24 hours of issuance will expire automatically. Expired cards cannot be reissued or carried forward under any circumstances." },
      ],
    },
    {
      id: "how-to-win",
      title: "How to Scratch & Win",
      blocks: [
        {
          kind: "list",
          items: [
            "Log into your Pipze client portal at the scheduled release time.",
            "Navigate to Promotions -> Scratch & Win to view available cards.",
            "Scratch each card to reveal a prize amount (in USD).",
            "Winnings are credited as Bonus Credit to your trading account immediately upon scratching.",
            "Only 1 card is available per session (morning / evening), totalling 2 cards per day. Unused session cards expire before the next release.",
          ],
        },
      ],
    },
    {
      id: "requirements",
      title: "Winning Amount & Lot Requirement",
      blocks: [
        { kind: "p", text: "Scratch card winnings are awarded as trading credit. In order to convert the winning credit into withdrawable real balance, the following trading volume requirement must be fulfilled:" },
        {
          kind: "table",
          rows: [
            ["Minimum Deposit", "USD 100.00"],
            ["Lot Requirement to Unlock Winnings", "6 Standard Lots traded on eligible instruments"],
            ["Minimum Trade Duration", "3 minutes per trade (trades closed under 3 min do NOT count)"],
            ["Maximum Real Balance Retained on Conversion", "USD 30.00"],
            ["Excess Equity (Credit-Earned)", "Auto-withdrawn / removed at conversion"],
          ],
        },
        { kind: "subhead", text: "Detailed Conversion Mechanics" },
        {
          kind: "list",
          items: [
            "Minimum Deposit: A minimum deposit of USD 100.00 must be made into the live trading account to participate and qualify for credit conversion.",
            "Once the client completes 6 lots of trading on eligible instruments, a conversion event is triggered.",
            "Minimum Trade Duration: Any trade that is opened and closed in under 3 minutes will not be counted towards the 6-lot requirement, regardless of the lot size or instrument. Only trades held for 3 minutes or longer are eligible.",
            "At the time of conversion, the system checks the account's total equity. A maximum of USD 30.00 is retained as the client's real (withdrawable) main balance.",
            "Any equity that was generated using or backed by the Scratch & Win bonus credit - including unrealised profits, floating positions, and accumulated credit balance - is automatically removed from the account and treated as an auto-withdrawal.",
            "Only the USD 30.00 real balance remains post-conversion. Any additional genuine deposits made by the client remain unaffected.",
          ],
        },
        {
          kind: "note",
          title: "Example",
          text: "Client wins $120 in total scratch credits, trades 6 lots, and has $95 equity at conversion. Result: $30.00 is retained as real balance. The remaining $65 (credit-earned equity) is auto-withdrawn.",
        },
      ],
    },
    {
      id: "instruments",
      title: "Eligible Trading Instruments",
      blocks: [
        { kind: "p", text: "Lot volume counted towards the 6-lot requirement is exclusively valid on the following instruments:" },
        {
          kind: "table",
          head: ["Symbol", "Instrument", "Category"],
          rows: [
            ["XAUUSD", "Gold vs US Dollar", "Precious Metals"],
            ["XAGUSD", "Silver vs US Dollar", "Precious Metals"],
            ["EURUSD", "Euro vs US Dollar", "Forex Major"],
            ["GBPUSD", "British Pound vs US Dollar", "Forex Major"],
          ],
        },
        {
          kind: "p",
          text: "Trades on any other instrument - including other forex pairs, indices, energies, or cryptocurrencies - do not contribute to the lot requirement and are not eligible for credit conversion under this Promotion.",
        },
      ],
    },
    {
      id: "bonus-conditions",
      title: "Bonus Credit Conditions",
      blocks: [
        {
          kind: "list",
          items: [
            "All scratch card winnings are issued as non-withdrawable trading credit until the lot requirement is met.",
            "Credit cannot be transferred between accounts.",
            "Credit cannot be used to meet margin requirements on instruments outside the eligible list.",
            "Multiple scratch card winnings are cumulative and share a single 6-lot requirement per conversion cycle.",
            "Hedging, scalping with the intent to abuse the promotion, and latency arbitrage are strictly prohibited and may result in forfeiture of all credit.",
          ],
        },
      ],
    },
    {
      id: "prohibited",
      title: "Prohibited Activities",
      blocks: [
        {
          kind: "p",
          text: "Pipze maintains a zero-tolerance policy toward any form of promotion abuse. The following activities will result in immediate disqualification, forfeiture of all credit and converted balances, and potential account suspension:",
        },
        {
          kind: "list",
          items: [
            "Opening opposite positions (hedging) solely to lock in bonus credit without genuine market exposure.",
            "Using automated systems or bots designed exclusively to satisfy the lot requirement.",
            "Coordinating trades across multiple accounts to manipulate volume counts.",
            "Deliberately opening and closing trades within 3 minutes to artificially inflate lot count - such trades are void and will not be counted.",
            "Providing false or unverified identification to access the Promotion.",
            "Any activity Pipze determines, in its sole discretion, to constitute promotional abuse.",
          ],
        },
      ],
    },
    {
      id: "duration",
      title: "Promotion Duration & Availability",
      blocks: [
        {
          kind: "list",
          items: [
            "The Promotion runs until all 60 scratch cards have been distributed or until the end date announced by Pipze, whichever comes first.",
            "Pipze reserves the right to extend, suspend, or terminate the Promotion at any time without prior notice.",
            "Cards issued before any termination date remain valid subject to these Terms & Conditions.",
          ],
        },
      ],
    },
    {
      id: "disclaimers",
      title: "General Disclaimers",
      blocks: [
        {
          kind: "list",
          items: [
            "Forex and precious metals trading involves significant risk of loss and is not suitable for all investors.",
            "Scratch card winnings do not constitute a guarantee of profit or capital protection.",
            "Pipze is not liable for any losses incurred during or after the use of bonus credit.",
            "These Terms & Conditions are subject to change. The latest version will always be published on the official Pipze website.",
            "In the event of any dispute, the decision of Pipze shall be final and binding.",
            "These Terms & Conditions are governed by the laws of the jurisdiction in which Pipze is registered.",
          ],
        },
        { kind: "p", text: "For support or queries regarding this Promotion, please contact Pipze client support through the official website or your dedicated account manager." },
      ],
    },
  ],
  footer: "© 2026 Pipze. All rights reserved. | Version 1.0 | Effective 13 April 2026",
  back: { label: "Back to Scratch & Win", href: "/forex-promotions/scratch-and-win" },
};

export const tourTerms: TermsDoc = {
  slug: "trade-and-win-tour-terms",
  crumb: "Trade & Win Tour Terms",
  eyebrow: "Promotional Campaign · Terms & Conditions",
  title: "Trade & Win Tour Rewards",
  intro:
    "Please read these Terms & Conditions carefully before participating. By taking part in the Trade & Win promotion, you confirm that you have read, understood, and agree to be bound by the terms set out below.",
  summary: [
    { label: "Claim window", value: "7 days" },
    { label: "Reward", value: "Personal" },
    { label: "Cash alternative", value: "Not guaranteed" },
    { label: "Clauses", value: "14" },
  ],
  issuer: {
    title: "Pipze Market Limited",
    subtitle: "Financial Services Provider · Tour Reward Promotional Campaign",
    facts: [...pipzeRegistration, { label: "Services", value: "Foreign Exchange (FX), CFDs, eWallet Services" }],
  },
  sections: [
    {
      id: "eligibility",
      title: "Eligibility & Qualification",
      blocks: [
        {
          kind: "p",
          text: "Tour rewards are available only to eligible participants who have successfully completed the applicable trading requirement for the specific tour shown in the Trade & Win promotion. The participant must hold a verified and active live trading account with Pipze and must satisfy all applicable KYC and promotional requirements.",
        },
        { kind: "p", text: "Only trading activity that qualifies under the published rules of the relevant tour will be considered. Pipze may verify the participant's account, identity, trading history, and eligibility before confirming the reward." },
      ],
    },
    {
      id: "identity",
      title: "Winner Identity & Non-Transferability",
      blocks: [
        {
          kind: "note",
          title: "The tour is personal to the qualifying participant",
          text: "The person whose name and identity were used to complete the qualifying trading activity is the person entitled to travel. The tour reward cannot be sold, transferred, assigned, gifted, or substituted to another person.",
        },
        { kind: "p", text: "The name on the tour booking and travel documents must match the verified identity of the eligible participant. Pipze may request valid government-issued identification before confirming or issuing the booking." },
        { kind: "p", text: "If the eligible participant is unable or unwilling to travel, Pipze is not required to transfer the reward to another person or provide a cash alternative." },
      ],
    },
    {
      id: "selection",
      title: "Tour Selection & Company Decision",
      blocks: [
        {
          kind: "p",
          text: "The tour destination, package, travel dates, duration, hotel category, airline or transport provider, itinerary, activities, and other travel arrangements may be determined or approved by Pipze based on availability and the applicable promotional package.",
        },
        {
          kind: "facts",
          items: [
            { label: "Destination", value: "The destination shown for the qualifying tier may be subject to availability and may be replaced with another destination or package of comparable value where necessary." },
            { label: "Final Arrangement", value: "Pipze may determine the final booking arrangement, itinerary, travel dates, and participating travel suppliers for the qualifying tour." },
          ],
        },
        {
          kind: "p",
          text: "Unless expressly stated otherwise in the individual promotion, the participant does not have an automatic right to choose a different destination, airline, hotel, travel date, itinerary, or cash equivalent.",
        },
      ],
    },
    {
      id: "booking",
      title: "Booking & Travel Dates",
      blocks: [
        { kind: "p", text: "Once the participant qualifies, Pipze will communicate the applicable process for claiming and arranging the tour. The participant must provide the requested information within the period specified by Pipze." },
        { kind: "p", text: "Travel dates are subject to availability and may be selected or approved by Pipze. Blackout dates, peak-season restrictions, airline availability, hotel availability, or other operational limitations may apply." },
        { kind: "p", text: "Failure to provide the required information within the stated period may result in the tour reward being forfeited." },
      ],
    },
    {
      id: "documents",
      title: "Passport, Visa & Travel Documents",
      blocks: [
        {
          kind: "p",
          text: "The participant is solely responsible for holding a valid passport, visa, entry permit, vaccination certificate, travel insurance, or any other document required for the destination and applicable transit countries, unless expressly stated otherwise by Pipze.",
        },
        {
          kind: "p",
          text: "Pipze does not guarantee that a visa or entry permission will be granted. If the participant is unable to travel because of visa refusal, an invalid or expired passport, immigration restrictions, or missing travel documents, the reward may be treated as forfeited.",
        },
      ],
    },
    {
      id: "itinerary",
      title: "Flights, Hotel & Itinerary",
      blocks: [
        {
          kind: "p",
          text: "Where included in the applicable tour package, Pipze may arrange or pay for the specified flights, accommodation, transfers, and activities. The exact airline, flight schedule, hotel, room type, transport provider, and itinerary may vary from promotional images or examples.",
        },
        {
          kind: "p",
          text: "Any changes required because of availability, operational requirements, airline schedules, hotel availability, weather, government restrictions, or other circumstances may be made by Pipze or its travel partners without creating a right to compensation or a cash alternative.",
        },
      ],
    },
    {
      id: "companion",
      title: "Companion / Guest Policy",
      blocks: [
        { kind: "p", text: "If the qualifying tour package includes travel for a companion or additional person, the number of travelers and eligibility of the companion will be determined by the specific tour package." },
        {
          kind: "p",
          text: "The qualifying participant cannot replace the eligible winner with another primary traveler. Where a companion is permitted, Pipze may require the companion's details and documents in advance and may impose additional conditions or costs for any services outside the included package.",
        },
      ],
    },
    {
      id: "claim",
      title: "Claim & Confirmation",
      blocks: [
        { kind: "p", text: "The tour reward must be claimed within 7 (seven) calendar days from the date the participant is notified of eligibility, unless a different period is expressly stated for the specific promotion." },
        { kind: "p", text: "Eligibility does not automatically constitute a confirmed travel booking. The reward becomes confirmed only after Pipze verifies the participant's eligibility and the required booking and travel information has been accepted." },
        { kind: "note", tone: "warn", title: "Important", text: "Participants should not make non-refundable personal travel arrangements based only on a qualification notification. Travel is subject to final confirmation and availability." },
      ],
    },
    {
      id: "cancellation",
      title: "Cancellation, No-Show & Changes",
      blocks: [
        { kind: "p", text: "If the participant cancels, fails to provide required documents, does not appear for scheduled travel, misses a required departure, or otherwise becomes unable to use the tour, Pipze may treat the reward as forfeited." },
        { kind: "p", text: "Once a booking has been confirmed, changes requested by the participant may be subject to airline, hotel, travel-agent, supplier, or administrative charges. Such charges may be payable by the participant." },
        { kind: "p", text: "Pipze may, where reasonably necessary, reschedule or modify the booking because of supplier availability, operational requirements, travel restrictions, weather, or other circumstances outside its reasonable control." },
      ],
    },
    {
      id: "costs",
      title: "Costs, Taxes & Personal Expenses",
      blocks: [
        {
          kind: "p",
          text: "Only the items expressly included in the applicable tour package are covered by Pipze. Unless specifically stated otherwise, the participant is responsible for personal spending, meals not included in the package, room upgrades, excess baggage, airport or hotel incidentals, local transportation outside the itinerary, travel insurance, visa fees, passport fees, and other personal expenses.",
        },
        { kind: "p", text: "Any applicable taxes, duties, government charges, tourism fees, or other statutory costs that are not expressly included in the tour package may be the responsibility of the participant." },
      ],
    },
    {
      id: "fair-usage",
      title: "Fair Usage & Disqualification",
      blocks: [
        { kind: "p", text: "Pipze reserves the right to disqualify a participant and cancel the tour reward if it determines, at its sole discretion, that the participant has engaged in:" },
        {
          kind: "list",
          items: [
            "Manipulation, fraud, collusion, or any activity intended to artificially generate qualifying trading volume;",
            "Use of multiple accounts, false identity, inaccurate KYC information, or other methods intended to obtain more than one reward;",
            "Prohibited trading behaviour or abuse of the promotional rules;",
            "Any other conduct that Pipze reasonably considers inconsistent with the purpose or fair use of the promotion.",
          ],
        },
        { kind: "p", text: "Pipze may verify qualifying activity before or after a reward is confirmed. Its decision regarding eligibility and reward entitlement under this clause is final and binding, subject to applicable law." },
      ],
    },
    {
      id: "force-majeure",
      title: "Safety, Travel & Force Majeure",
      blocks: [
        { kind: "p", text: "The participant is responsible for complying with the laws, immigration rules, health requirements, safety requirements, and instructions applicable in the destination and transit locations." },
        {
          kind: "p",
          text: "Pipze is not responsible for delays, cancellations, interruptions, denied boarding, border restrictions, natural disasters, epidemics, political events, strikes, airline or hotel failures, government actions, or other circumstances beyond its reasonable control. Where possible, Pipze may work with its travel partners to provide an alternative arrangement.",
        },
      ],
    },
    {
      id: "amendment",
      title: "Amendment & Withdrawal",
      blocks: [
        {
          kind: "p",
          text: "Pipze reserves the right, at its sole discretion and without prior notice, to modify, suspend, extend, or terminate the Trade & Win promotion, including qualifying targets, tour packages, destinations, booking process, or reward availability, where permitted by applicable law.",
        },
        {
          kind: "p",
          text: "Pipze may also substitute a tour or travel package with another reward of comparable value where the original arrangement becomes unavailable or impractical. No cash alternative is guaranteed unless expressly stated in the applicable promotion.",
        },
      ],
    },
    {
      id: "general",
      title: "General Terms",
      blocks: [
        {
          kind: "list",
          items: [
            "The tour reward is non-transferable and cannot be exchanged for cash unless expressly stated otherwise.",
            "The eligible participant must travel under the same verified identity used to qualify for the promotion.",
            "Participation in the promotion does not exempt the client from Pipze's standard Terms of Business, Risk Disclosure, AML/KYC policy, or other applicable policies.",
            "By participating, the client agrees that Pipze may use their name, photographs, testimonials, and submitted travel or social-media content for promotional purposes where permitted by applicable law and subject to any required consent.",
            "These Terms & Conditions are governed by the operating terms of Pipze Market Limited. In case of any dispute regarding interpretation of these terms, the decision of Pipze management shall be final, subject to applicable law.",
          ],
        },
        {
          kind: "note",
          tone: "warn",
          title: "Risk Warning",
          text: "Trading foreign exchange contracts (FX) and CFDs carries a high level of risk and may not be suitable for all investors. This promotion does not constitute investment advice, and participation should not influence a client's trading decisions beyond their own risk appetite and objectives.",
        },
      ],
    },
  ],
  footer: "Questions about Tour Rewards? Our support team is available to help with qualification, tour claims, booking requirements, or reward queries.",
  back: { label: "Back to Trade & Win", href: "/forex-promotions/trade-and-win" },
};

export const goldMissionTerms: TermsDoc = {
  slug: "gold-mission-terms",
  crumb: "Gold Mission Terms",
  eyebrow: "Official Promotion Terms",
  title: "Gold Mission — $500 Cash Prize",
  intro:
    "These Terms and Conditions govern participation in the “Gold Mission” promotion offered by Pipze Market Limited. By registering for the promotion, you confirm that you have read, understood and accepted these terms in full.",
  summary: [
    { label: "Period", value: "1 – 30 Sep 2026" },
    { label: "Instrument", value: "Gold (XAUUSD)" },
    { label: "Winners", value: "30 lucky traders" },
    { label: "Prize", value: "$500 cash each" },
  ],
  issuer: {
    title: "Pipze Market Limited",
    subtitle: "Financial Services Provider · Gold Mission Promotion",
    facts: [
      { label: "Registration", value: "International Business Company in Saint Lucia" },
      { label: "Registration number", value: "2025-00182" },
      { label: "Registered address", value: "Ground Floor, The Sotheby Building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia" },
      { label: "Official website", value: "www.pipze.com" },
      { label: "Authorized services", value: "Foreign Exchange Contracts (FX), CFDs, eWallet Services" },
      { label: "Promotion campaign", value: "Gold Mission — $500 Cash Prize" },
    ],
  },
  preface: {
    kind: "note",
    title: "Important Legal Notice",
    text: "This promotion is offered at the sole discretion of Pipze Market Limited (“Pipze”, “the Company”). These Terms are supplementary to, and must be read together with, the Pipze Client Agreement, Risk Disclosure, and all other legal documents published on www.pipze.com. In the event of any conflict, these promotion terms prevail for matters relating to Gold Mission only.",
  },
  sections: [
    {
      id: "overview",
      title: "Promotion Overview",
      blocks: [
        {
          kind: "p",
          text: "Gold Mission is a premium trading promotion designed to reward clients who trade Gold (XAUUSD) on a Pipze live trading account during the promotion period. Clients who fulfill the qualifying deposit and trading volume requirements enter an exclusive pool from which 30 lucky winners will be selected, each receiving a real cash prize of USD 500.",
        },
        {
          kind: "facts",
          items: [
            { label: "Cash prize", value: "$500 per winning trader" },
            { label: "Total winners", value: "30 lucky traders rewarded" },
            { label: "Min. deposit", value: "$1,000 new qualifying deposit" },
            { label: "Trading volume", value: "150 lots Gold (XAUUSD) closed volume" },
          ],
        },
        { kind: "note", title: "Total Prize Pool: USD 15,000", text: "30 verified winners × USD 500 withdrawable cash prize." },
      ],
    },
    {
      id: "period",
      title: "Promotion Period",
      blocks: [
        { kind: "p", text: "The promotion commences on 1st September 2026 at 00:00 (server time) and concludes on 30th September 2026 at 23:59 (server time)." },
        {
          kind: "list",
          items: [
            "Only deposits credited within the promotion period count towards the qualifying deposit requirement.",
            "Only positions opened and closed within the promotion period count towards the qualifying trading volume.",
            "Positions left open at the close of the promotion period will not be included in volume calculations.",
            "The Company reserves the right to extend, shorten or terminate the promotion period at its sole discretion.",
          ],
        },
      ],
    },
    {
      id: "eligibility",
      title: "Eligibility",
      blocks: [
        {
          kind: "list",
          items: [
            "The promotion is open to all Pipze clients aged 18 years or above who hold a verified (KYC-approved) live trading account.",
            "Both new and existing clients may participate, provided the new deposit requirement in Clause 5 is met.",
            "Participation is limited to one entry per client. Multiple accounts held by the same individual will be treated as a single entry, and volumes across accounts will not be combined.",
            "Joint accounts, corporate accounts operated by nominees, and accounts sharing the same IP address, device, payment instrument or identity documents may be disqualified at the Company's discretion.",
            "Employees, directors, agents, Introducing Brokers, affiliates of Pipze Market Limited and their immediate family members are not eligible.",
            "Residents of restricted jurisdictions listed in Clause 13 are not eligible.",
            "Demo accounts, Cent accounts and any accounts opened after the promotion closing date do not qualify.",
          ],
        },
      ],
    },
    {
      id: "registration",
      title: "Registration & Participation Steps",
      blocks: [
        { kind: "p", text: "Participation in the Gold Mission is simple, free of charge, and requires no entry fees beyond standard trading deposits:" },
        {
          kind: "steps",
          items: [
            { title: "Register for the Promotion", text: "Opt in via the “Register Now” link, the Pipze Client Portal, or by confirming with your dedicated account manager before 30th September 2026." },
            { title: "Fund Your Live Account", text: "Make a fresh qualifying deposit of USD 1,000 or more during the active promotion period." },
            { title: "Trade Gold (XAUUSD)", text: "Complete a minimum of 150 standard lots on Gold (XAUUSD) with round-turn trades within the promotion period." },
            { title: "Enter the Lucky Draw", text: "All qualified traders enter the electronic draw automatically for a chance to win $500 cash." },
          ],
        },
      ],
    },
    {
      id: "criteria",
      title: "Qualifying Criteria",
      blocks: [
        { kind: "p", text: "To be entered into the winner selection pool, a participant must satisfy all of the following conditions within the promotion period:" },
        {
          kind: "table",
          rows: [
            ["New Deposit", "Minimum USD 1,000 (or currency equivalent) deposited during the promotion period. Internal transfers, bonus credits and re-deposits of funds withdrawn during the promotion period do not count as new deposits."],
            ["Trading Volume", "Minimum 150 standard lots of Gold (XAUUSD), opened and closed within the promotion period."],
            ["Eligible Instrument", "Gold (XAUUSD) only. Other metals, currency pairs, indices, shares or commodities do not count towards the qualifying volume."],
            ["Account Status", "Live account, KYC-verified and in good standing at the time of the draw and at the time of prize payout."],
            ["Registration", "Valid opt-in completed before the end of the promotion period."],
          ],
        },
        {
          kind: "note",
          title: "Please Note",
          text: "Meeting the qualifying criteria confirms guaranteed entry into the selection pool. It does not guarantee a prize, as the total number of winners is limited to 30 lucky participants.",
        },
      ],
    },
    {
      id: "volume",
      title: "Lot Volume Calculation",
      blocks: [
        {
          kind: "list",
          items: [
            "One standard lot of XAUUSD equals 100 troy ounces, in line with the contract specifications published on www.pipze.com.",
            "Volume is counted on closed round-turn trades only (open + close = 1 lot counted).",
            "Trades held for less than 3 minutes may be excluded from the volume calculation at the Company's discretion, to prevent artificial volume generation.",
            "Fully hedged (opposite) positions opened and closed with the intention of inflating volume will be excluded.",
            "Volume from bonus-funded trading may be counted, subject to the terms of the applicable bonus programme.",
            "The Company's server records and back-office reports are the sole and conclusive source of volume data.",
          ],
        },
      ],
    },
    {
      id: "selection",
      title: "Winner Selection",
      blocks: [
        {
          kind: "list",
          items: [
            "All participants who fulfil the qualifying criteria in Clause 5 will be entered into the winner selection pool.",
            "30 winners will be selected from the qualified pool by a random electronic draw conducted by the Company after the promotion closes.",
            "Each qualified participant receives one entry in the draw, regardless of the volume traded above the minimum requirement.",
            "Each participant may win only once. Duplicate selections will be re-drawn.",
            "If fewer than 30 participants qualify, the Company reserves the right to award prizes only to those who qualified, or to re-allocate the remaining prizes at its discretion.",
            "The draw is supervised by the Company's compliance team and its outcome is final and binding. No correspondence will be entered into regarding the selection process.",
          ],
        },
      ],
    },
    {
      id: "payout",
      title: "Prize & Payout",
      blocks: [
        {
          kind: "list",
          items: [
            "Each of the 30 winners receives USD 500 in cash, credited directly to their Pipze live trading account.",
            "The prize is credited as withdrawable balance and is not subject to additional turnover requirements, unless otherwise stated at the time of the award.",
            "Prizes will be credited within 10 working days of the result announcement.",
            "The prize is non-transferable and cannot be exchanged for credit, bonus, goods or any other benefit.",
            "Winners must have a fully verified account and complete any additional compliance checks requested before the prize is released.",
            "Any taxes, levies or charges arising from the prize are the sole responsibility of the winner.",
            "If a winner's account is closed, suspended or found in breach of these Terms before payout, the prize is forfeited and may be re-awarded.",
          ],
        },
      ],
    },
    {
      id: "results",
      title: "Result Announcement",
      blocks: [
        {
          kind: "p",
          text: "The list of winners will be published within 7 working days after the promotion closes, via the Pipze website, official email communication and official social media channels. Winners will additionally be notified by email and/or by their account manager.",
        },
        {
          kind: "p",
          text: "By participating, clients consent to the publication of their name (partially masked, where applicable), country and trading account nickname for the purpose of announcing results and for the Company's marketing activities.",
        },
      ],
    },
    {
      id: "prohibited",
      title: "Prohibited Activity & Disqualification",
      blocks: [
        { kind: "p", text: "The following activities will result in immediate disqualification and, where applicable, forfeiture of the prize and any related profits:" },
        {
          kind: "list",
          items: [
            "Arbitrage trading, latency arbitrage, tick scalping, or exploitation of price feed errors, quotation delays or platform malfunctions.",
            "Hedging between two or more accounts, whether held by the participant or by third parties, for the purpose of generating volume without market risk.",
            "Opening accounts under false, duplicate or nominee identities.",
            "Group or coordinated trading schemes designed to increase the number of entries in the draw.",
            "Deposits made and withdrawn shortly after qualification solely to satisfy the deposit requirement.",
            "Any activity which the Company reasonably determines to be abusive of the promotion, contrary to the spirit of fair trading, or in breach of the Client Agreement or applicable AML/KYC regulations.",
          ],
        },
        {
          kind: "note",
          tone: "warn",
          title: "Company Enforcement Rights",
          text: "Pipze reserves the right to investigate any account, withhold or reverse prize credits, and close positions or accounts where abuse of the promotion is suspected. The Company's decision in such matters is final.",
        },
      ],
    },
    {
      id: "general",
      title: "General Terms",
      blocks: [
        {
          kind: "list",
          items: [
            "The Company reserves the right to amend, suspend, cancel or terminate this promotion, in whole or in part, at any time and without prior notice.",
            "The Company reserves the right to refuse or withdraw participation from any client, at its sole discretion, without providing a reason.",
            "Participation in the promotion does not affect a client's ability to trade, deposit or withdraw funds under normal terms.",
            "Clients may withdraw funds at any time during the promotion; however, withdrawals may cause the qualifying deposit condition to no longer be satisfied.",
            "These Terms are published in English. Where translated versions are provided, the English version prevails in the event of any discrepancy.",
            "These Terms are governed by the laws of Saint Lucia, and any dispute is subject to the exclusive jurisdiction of the competent courts of Saint Lucia.",
            "All decisions made by Pipze Market Limited in connection with this promotion are final and binding on all participants.",
          ],
        },
      ],
    },
    {
      id: "risk",
      title: "Risk Warning",
      blocks: [
        {
          kind: "p",
          text: "Trading in foreign exchange contracts (FX), contracts for differences (CFDs) and precious metals such as Gold carries a high level of risk and may not be suitable for all investors. The high degree of leverage can work against you as well as for you and may result in losses exceeding your initial deposit.",
        },
        {
          kind: "list",
          items: [
            "Possibility of sustaining losses in excess of your initial deposit.",
            "Market volatility can lead to rapid changes in trading conditions.",
            "Past performance is not indicative of future results.",
            "Participation in this promotion is entirely voluntary and undertaken at the client's own risk.",
          ],
        },
        {
          kind: "note",
          tone: "warn",
          title: "Important Risk Notice",
          text: "This promotion is not an incentive to over-trade. Clients should trade only within their own risk tolerance and should seek independent financial advice if they do not fully understand the risks involved. Pipze does not guarantee profits.",
        },
      ],
    },
    {
      id: "restricted",
      title: "Restricted Regions",
      blocks: [
        {
          kind: "p",
          text: "Pipze Market Limited does not offer its services, including this promotion, to residents of certain jurisdictions such as Afghanistan, Cote d'Ivoire, Cuba, Iran, Libya, Myanmar, North Korea, Sudan, Puerto Rico, USA, Syria and Yemen. This list may be updated from time to time; please refer to the Restricted Countries page for the most current information. It remains the client's responsibility to ensure compliance with local laws.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact Us",
      blocks: [
        { kind: "p", text: "For any questions regarding the Gold Mission promotion or these Terms and Conditions, please reach out to our dedicated support team:" },
        {
          kind: "facts",
          items: [
            { label: "Email support", value: "support@pipze.com" },
            { label: "Phone support", value: "+1 7195639171" },
            { label: "WhatsApp official", value: "+971 54 246 7717" },
            { label: "Help center", value: "pipze.com/help-center" },
          ],
        },
      ],
    },
  ],
  footer: "Last updated: 31 August 2026 · Version 1.0",
  back: { label: "Back to Trade & Win", href: "/forex-promotions/trade-and-win" },
};
