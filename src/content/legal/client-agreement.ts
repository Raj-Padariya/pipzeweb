import type { LegalDoc } from "./types";

// The live page is ~51k characters; only clauses 1–10.5 plus the highlighted clauses 12, 21, 24 and 33 could be captured.
export const clientAgreement: LegalDoc = {
  slug: "client-agreement",
  title: "Client Agreement",
  summary: "Terms and conditions for client accounts and trading",
  partial: true,
  intro: [
    {
      terms: [
        ["Company", "Pipze Market Limited — Financial Services Provider"],
        [
          "Registration",
          "Pipze Market Limited, Company registration Number: 2025-00182 with registered address Ground Floor, The Sotheby building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia.",
        ],
        ["Registered Office", "Ground Floor, The Sotheby Building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia"],
        ["Services", "Brokerage, training and managed account services in currencies, commodities, indexes, CFDs and leveraged financial instruments"],
      ],
    },
  ],
  sections: [
    {
      id: "introduction",
      heading: "1. Introduction",
      blocks: [
        "Pipze Market Limited (hereinafter referred to as the 'Company'), Company registration Number: 2025-00182 with registered address Ground Floor, The Sotheby building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia.",
        "The objects of the Company are all subject matters not forbidden by International Business Companies (Amendment and Consolidation) one of the largest business conglomerates in South Eastern Europe.",
        'The Account Opening Agreement (herein the "Agreement") sets out the terms and conditions for the provision of investment services under the International Business Companies (Amendment and Consolidation) Act, by Pipze Market Limited (herein the "Company") to the Clients.',
        {
          title: "Agreement Acceptance",
          note: "Client hereby acknowledges, confirms and accepts to be legally bound by the terms and conditions as set for the Account Opening between client and the company.",
        },
      ],
    },
    {
      id: "definitions",
      heading: "2. Definitions and Interpretations",
      blocks: [
        "Terms stated below shall have the following meanings and may be used in the singular or plural as appropriate:",
        { h: "Account & Client" },
        {
          terms: [
            ["\u201CAccount\u201D", "A personalized account of the Client with the Company. The Client is allowed to have only 1 (one) account with the Company"],
            ["\u201CClient\u201D", "A natural or legal person, accepted by the Company as its Client to whom services will be provided by the Company under the Terms"],
            [
              "\u201CCompany\u201D",
              "Pipze Market Limited, Company registration Number: 2025-00182 with registered address Ground Floor, The Sotheby building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia.",
            ],
          ],
        },
        { h: "Trading Terms" },
        {
          terms: [
            ["\u201CAsk Price\u201D", "The price at which the Company is willing to sell a CFD"],
            ["\u201CBid Price\u201D", "The price at which the Company is willing to buy a CFD"],
            ["\u201CBalance\u201D", "The sum of the Client Account after the last completed order and deposit/withdrawal operation"],
            ["\u201CContract\u201D", "Any contract for the purchase or sale of any commodity, security, currency or other financial instruments"],
          ],
        },
        { h: "Platform & Services" },
        {
          terms: [
            ["\u201CCompany's Website\u201D", "www.pipze.com or any other website that may be the Company's website from time to time"],
            ["\u201CTrading Platform\u201D", "Any online trading platform made available to the Client by the Company"],
            ["\u201CServices\u201D", "The services to be provided by the Company to the Client construed by these Terms"],
          ],
        },
        { h: "Security & Compliance" },
        {
          terms: [
            ["\u201CFATCA\u201D", "Foreign Account Tax Compliance Act"],
            ["\u201CCRS\u201D", "Common Reporting Standard"],
            ["\u201CMargin\u201D", "The necessary guarantee funds to open positions and maintain Open Positions"],
          ],
        },
      ],
    },
    {
      id: "scope",
      heading: "3. Scope of the Account Opening Agreement",
      blocks: [
        "3.1 Pipze Market Limited, We have carved a reputation as a leader of the revolution in online trading by providing a reliable, user-oriented trading environment built on the most advanced platforms. As we continue to grow internationally and establish ourselves as a global brand, our main priority will remain your profitability, your success and your happiness as our clients and it always will be. Pipze Market Limited is a market leader in innovation and customer service. Our trading expertise encompasses currencies, precious metals, commodities, CFDs and Futures. Pipze Market Limited is a truly diverse, inclusive and international company.",
        "3.2 The Company reserves the right, at its discretion, at any time to withdraw the whole or any part of the Services on a temporary or permanent basis and the Client agrees that the Company will have no obligation to inform the Client of the reason.",
        "3.3 The Agreement is non-negotiable and overrides any other agreements, arrangements, express or implied statements made by Pipze Market Limited unless the Company, in its sole discretion, determines that the context requires otherwise.",
        "3.4 Under the provisions of the International Business Companies (Amendment and Consolidation) Act of 2007, the Electronic Evidence Act of 2004 and the Electronic Transactions Act of 2007, a distance contract is legally binding upon the contractors without the requirement of a signature. The Client hereby acknowledges that this Agreement and all of the terms and conditions thereof are legally binding upon him and breach of any of the terms and conditions of this Agreement shall give rise to possible legal actions, should out-of-court settlement does not prove of a sufficient settlement method of any matter arising out of or in connection with any term or condition of this Agreement.",
        "3.5 The Client hereby acknowledges and agrees that:",
        {
          list: [
            '(a) By completing and submitting the online Account Opening Agreement and clicking on the "I Accept" button or similar buttons or links as may be designated by the Company on the Company\'s Main Website(s) shows his approval of this Agreement;',
            "(b) By continuing to access or use the Company's Main Website(s).",
          ],
        },
      ],
    },
    {
      id: "client-acceptance",
      heading: "4. Client Acceptance Policy",
      blocks: [
        "4.1 The Prospective Client acknowledges and understands that the Company is not obliged and/or required under any applicable laws or regulations to accept any Prospective Client as its Client. The Company has the right to decline and/or refuse to accept a Prospective Client as its Client, if it reasonably believes that the Prospective Client might pose a risk to the Company and/or if accepting such a Prospective Client shall be against the Company's Client Acceptance Policy. It should be noted that the Company is under no obligation to provide any reason for not accepting a Prospective Client as its Client.",
        "4.2 The Prospective Client must fill in and submit the online Account Opening Application Form found on the Company's website and provide to the Company all the required identification documentation. The Company shall then send a notice of acceptance to the Prospective Client confirming that he has been successfully accepted as a Client of the Company.",
        "4.3 The Client acknowledges and understands that the Company has the right to refuse to activate an account and/or shall not accept any money from any Prospective Client until all documentation requested has been provided to the Company, which has been properly and fully completed by the Prospective Client. The Prospective Client shall not yet be considered as a Client of the Company if all internal Company checks, including without limitation to anti-money laundering checks and the appropriateness tests have not been duly satisfied. The Client acknowledges and understands that the Company may request additional due diligence documents for further clarification.",
        "4.4 The Company has the right to request for additional documentation and/or information from the Client at any time throughout the term of this Agreement and/or the business relationship with the Client. Should the Client not provide such additional documentation and/or information the Company may at its own discretion terminate its business relationship with the Client.",
        "4.5 The Company has the right to close any Account opened by a Prospective Client which has not been approved by the Company and which has been pending for approval for a set period of 3 (three) months.",
        {
          terms: [
            ["Documentation Required", "Government-issued ID, proof of address, and financial documentation"],
            ["AML Compliance", "Anti-money laundering checks and appropriateness tests"],
            ["Processing Time", "Account approval within 3 months of application submission"],
          ],
        },
      ],
    },
    {
      id: "commencement",
      heading: "5. Commencement of the Account Opening Agreement",
      blocks: [
        "5.1 The Commencement Date of the Agreement shall be the date the Prospective Client receives the notice that he has been accepted as a Client of the Company and which contains the trading account number and login details.",
      ],
    },
    {
      id: "client-categorization",
      heading: "6. Client Categorization",
      blocks: [
        "6.1 The Company attaches different levels of regulatory protection to each category and hence to Clients within each category. In particular, Retail Clients are afforded the most regulatory protection; Professional Clients and ECPs are considered to be more experienced, knowledgeable and sophisticated and able to assess their own risk and are thus afforded fewer regulatory protections.",
        "6.2 The Company offers its clients the possibility to request re-categorization and thus to increase or decrease the level of regulatory protections afforded. Where a client requests a different categorization (either on an overall level or on a product level), the Client needs to meet certain specified quantitative and qualitative criteria.",
        "6.3 On the basis of the Client's request, the Company undertakes an adequate assessment of the expertise, experience and knowledge of the Client to give reasonable assurance, in the light of the nature of transactions or services envisaged that the Client is capable of making his/her own investment decisions and understanding the risks involved.",
      ],
    },
    {
      id: "capacity",
      heading: "7. Capacity",
      blocks: [
        "7.1 The Parties are entering into this Agreement as principal to principal. For the avoidance of any doubt, in relation to individual Orders for CFD transactions the Company shall not execute such Orders against its Client as a principal to principal, but shall transmit or arrange for the execution of such Orders acting in behalf of its Client with a third party (Execution Venue).",
        "7.2 The Client is acting as a principal and not as agent or representative or trustee or custodian on behalf of someone else. The Client may act on behalf of someone else only if the Company specifically consents to this in writing and provided all the documents required by the Company for this purpose are received.",
        "7.3 Even if the Client identifies a legal or natural person ('The third party') who is responsible for acting on the Client's behalf, through a power of attorney, the Company is not accepting the third party as a client, unless specifically agreed otherwise. As a result, no information shall be disclosed to the third party in relation to the Client and/or the Clients trading activity. However, the third party can give instructions to the company on the Client's behalf.",
      ],
    },
    {
      id: "assurances",
      heading: "8. Assurances and Guarantees",
      blocks: [
        "The Client assures and guarantees that:",
        "8.1 The funds deposited with the Company, belong to the Client and are free of any lien, charge, pledge or other impediment",
        "8.2 The funds are not direct or indirect proceeds of any illegal act or omission or product of any illegal activity and",
        "8.3 Acts for himself/herself and is not a representative or trustee of a third person, unless he/she produces to the satisfaction of the Company document(s) to the contrary.",
        "8.4 The Client guarantees the authenticity and validity of any document sent to the Company during the account opening process and the life of the account.",
      ],
    },
    {
      id: "services",
      heading: "9. Services",
      blocks: [
        "9.1 Under these Terms, the Client may enter into transactions with the Execution Venue in the following financial instruments:",
        {
          list: [
            "(a) CFD on currencies, equities, precious metals, financial indices, future contracts and any other trading tools.",
            "(b) Options, futures, swaps, forward rate agreements and any other derivative contracts relating to securities, currencies, interest rates or yields, or other derivative instruments, financial indices or financial measures which may be settled physically or in cash.",
            "(c) Options, futures, swaps, forward rate agreements and any other derivative contracts relating to commodities that must be settled in cash or may be settled in cash at the option of one of the parties (otherwise than by reason of a default or other termination event).",
            "(d) Options, futures, swaps, and other derivative contract relating to commodities that can be physically settled provided that they are traded on a trusted market and/or an MTF.",
            "(e) Options, futures, swaps, forwards and any other derivative contracts relating to commodities that can be physically settled not otherwise mentioned in point (d) above and not being for commercial purposes, which have the characteristics of other derivative financial instruments, having regard to whether, inter alia, they are cleared and settled through recognized clearing houses or are subject to regular margin calls.",
            "(f) Options, futures, swaps, forward rate agreements and any other derivative contracts relating to climatic variables, freight rates, emission allowances or inflation rates or other official economic statistics that must be settled in cash or may be settled in cash at the option of one of the parties (otherwise that by reason of a default or other termination event), as well as any other derivative contracts relating to assess, rights, obligations, indices and measures not otherwise mentioned in this Section, which have the characteristics of other derivative financial instruments, having regard to whether, inter alia, they are cleared and settled through recognized clearing houses or are subject to regular margin calls.",
            "(g) Such other investments instruments agreed upon with the Company and allowed under the Company's License.",
          ],
        },
        "9.2 Orders may be placed as market Orders to buy or sell as soon as possible at the price obtainable in the market, or on selected products as limit and stop Orders to trade when the price reaches a predefined level. Limit Orders to buy and stop orders to sell must be placed below the current market price, and limit Orders to sell and stop Orders to buy must be placed above the current market price. If the bid price for sell Orders or ask price for buy Orders is reached, the Order will be filled as soon as possible at the price obtainable in the market. Limit and stop Orders are executed consistent with the Company's Best Execution Policy and are not guaranteed executable at the specified price or amount, unless explicitly stated by the Company for the specific Order.",
        "9.3 The Client will, unless otherwise agreed in writing, enter into Contracts as Principal with the Execution Venue. If the Client acts on behalf of a Principal, whether or not the Client identifies that Principal to the Company, the Company shall not be obliged to accept the said Principal as the Client, and consequently shall be entitled to accept the Client as Principal in relation to the Contract.",
        "9.4 The Prospective Client hereby acknowledges and agrees that any of the following actions Show his approval of the Agreement:",
        {
          list: [
            '(a) Completing and submitting the online Account Opening Agreement and clicking on the "I Accept" button or similar buttons or links as may be designated by the Company on the Company\'s Main Website(s); and/or',
            "(b) Continuing to access or use the Company's Main Website(s).",
          ],
        },
        {
          title: "Order Types",
          note: "Orders may be placed as market Orders to buy or sell as soon as possible at the price obtainable in the market, or on selected products as limit and stop Orders to trade when the price reaches a predefined level.",
        },
      ],
    },
    {
      id: "instructions",
      heading: "10. Instructions",
      blocks: [
        "10.1 The Client may give the Company oral or written instructions (which shall include instructions provided via the internet or by email as described below). The Company shall acknowledge the reception of the instructions orally or in writing, as appropriate.",
        "10.2 The Client shall notify the Company of the identity of any persons authorized to give instructions to the Company on behalf of the Client. Any such notice shall be in writing and shall set out the names and specimen signatures of the person or persons to be authorized.",
        "10.3 The Company shall be entitled to act upon the oral or written instructions to any person so authorized or any person who appears to the Company to be an Authorized Person, notwithstanding that the person is not, in fact, so authorized.",
        "10.4 Once an instruction has been given by or on behalf of the Client, it cannot be rescinded, withdrawn or amended without the Company's express consent. The Company may at its absolute discretion refuse any dealing instruction given by or on behalf of the Client without giving any reason or being liable for any loss occasioned thereby.",
        "10.5 The Client shall promptly give any instructions to the Company, which the Company may require of the Client. If the Client does not provide such instructions promptly, the Company may, in its absolute discretion, take such steps at the Client's cost, as the Company considers appropriate for its own protection or for protection of the Client. This provision is similarly applicable in situations when the Company is unable to obtain contact of with the Client.",
      ],
    },
    {
      id: "client-funds",
      heading: "12. Client Funds",
      blocks: [
        "12.1 All amounts handed over by the Client to the Execution Venue shall be held in an omnibus account named as Client Account together with money of other Clients, but not with company money.",
        "12.2 The Client has the right to withdraw the funds which are not used for margin covering, free from any obligations (Free Margin) from his/her Account.",
        "12.3 Money transfer request (withdrawal from Trading Account) is processed within three Business Days after receiving from the Client transfer request instructions.",
        { h: "Payment Processing" },
        "12.10 The client acknowledges that card and payment processing will be processed by Pipze Market Limited.",
      ],
    },
    {
      id: "risks",
      heading: "21. Risks",
      blocks: [
        { h: "Important Risk Warning" },
        "21.1 The Client acknowledges, recognizes and understands that trading and investments in leveraged as well as non-leveraged Contracts is:",
        {
          ordered: true,
          list: [
            "Highly Speculative — Trading involves substantial risk of loss",
            "Extreme Risk — May involve an extreme degree of risk",
            "Margin Trading — Appropriate only for persons who can assume risk of loss in excess of their margin deposit",
          ],
        },
        {
          title: "Leverage Example",
          note: "An example of a leveraged product is a CFD on Forex with a leverage of higher than 1:1. Clients may choose a leverage of 1:1 which makes the Contract non-leveraged.",
        },
      ],
    },
    {
      id: "prohibited-trading",
      heading: "24. Prohibited Trading",
      blocks: [
        '24.1 The Client is not allowed to enter into any form of prohibited trading i.e. certain trading techniques commonly known as "arbitrage trading", "picking/sniping" or the use of certain automated trading systems or "Expert Advisors".',
        { h: "Actions for Prohibited Trading" },
        "If the Company considers that the Client has been acting in prohibited manners, the Company may at its sole discretion take the following actions:",
        {
          list: [
            "Close the Client's account",
            "Suspend the Client's account for an indefinite period",
            "Carry out an investigation on the Client's account",
            "Charge a penalty fee to the Client",
            "Close the account and confiscate any profits from prohibited trading",
          ],
        },
      ],
    },
    {
      id: "termination",
      heading: "33. Termination",
      blocks: [
        "33.1 The Client relationship shall remain in force until terminated.",
        "33.2 Either party has the right to terminate cooperation immediately by giving written notice to the other. Termination will not affect any accrued rights. The Company will provide the notice to the Client either by phone or email (or both).",
        "33.3 The Company may terminate this Agreement with immediate effect without notice in an event of Default of the Client.",
        "33.4 Upon termination of this Agreement, all amounts payable by the Client to the Company will become immediately due and payable including all outstanding costs and any other amounts payable to the Company.",
      ],
    },
  ],
};
