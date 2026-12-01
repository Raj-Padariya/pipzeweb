import type { FaqItem } from "@/components/inner/Faq";

// Copy taken verbatim from https://www.pipze.com/forex-trading-accounts/<slug>.
// Fixed: "Phillipines", missing spaces ("spreads,lightning-fast", "theECN"), the Cent page's duplicated FAQ
// and the stray "Steps to Deposit:" label inside the Demo FAQ.

export type AccountSlug = "standard" | "zero-spread" | "ecn" | "swap-free" | "cent" | "demo";

type Advantage = { title: string; paragraphs: string[]; image: { file: string; width: number; height: number } };

export type AccountPage = {
  slug: AccountSlug;
  href: string;
  tab: string;
  title: string;
  heroText: string;
  stats: { value: string; label: string }[];
  whatIsTitle: string;
  whatIs: string[];
  advantagesTitle: string;
  advantages: Advantage[];
  spreadsTitle: string;
  faqs: FaqItem[];
};

const tightSpreadsHero = "Elevate your trading experience with tight spreads, lightning-fast execution and zero commissions.";
const depositFees = { value: "$0", label: "deposit fees" };

export const accountPages: Record<AccountSlug, AccountPage> = {
  standard: {
    slug: "standard",
    href: "/forex-trading-accounts/standard",
    tab: "Standard",
    title: "Standard Account",
    heroText: tightSpreadsHero,
    stats: [{ value: "1.1", label: "spreads from" }, { value: "$50", label: "minimum deposit" }, depositFees],
    whatIsTitle: "What is a Standard STP account?",
    whatIs: [
      "The Pipze Standard STP Account is perfect for live traders, with direct access to institutional spreads and high-liquidity dark pools, whether you are from Philippines, Thailand, or beyond. It assures deeper market penetration, consistent price transparency, swift execution, low spreads, and commission-free trading. Harnessing the Equinix Fibre Optic Network ensures speedy execution on all transactions.",
      "With the margin call level and stop out level set at 50% and 20%, you gain greater control over your trades and tighter risk management.",
    ],
    advantagesTitle: "Advantage of Pipze Standard STP Account",
    advantages: [
      {
        title: "Zero commission and tight floating spreads",
        paragraphs: [
          "Experience unmatched trading conditions with the Pipze Standard STP Account, offering industry-leading spreads that give you a clear advantage in the forex trading world.",
          "Our top-tier liquidity providers ensure deep liquidity levels, enabling us to offer our valued clients the tightest spreads across our genuine Standard STP Accounts. Whether you are trading from Philippines, Thailand, or beyond, gain a competitive edge by trading with us and enjoy the most favourable spreads available in the market.",
        ],
        image: { file: "zero-commission-and-tight-floating-spreads.webp", width: 843, height: 562 },
      },
      {
        title: "Trade with no dealing desk",
        paragraphs: [
          "Leveraging the Pipze Standard STP Account ensures that your trades are always conducted with the most prominent liquidity providers through the robust Pipze oneZero MT5 Bridge.",
          "Our firm conviction in providing a more transparent price sets us apart, a feature that is essential for traders. Through our system, we channel rates from a diverse range of independent liquidity providers, enabling us to secure the most competitive prices and narrow spreads.",
        ],
        image: { file: "trade-with-no-dealing-desk.webp", width: 665, height: 665 },
      },
      {
        title: "Lightning-fast execution through the Equinix Fibre Optic Network",
        paragraphs: [
          "Utilising our advanced fibre optic network, we swiftly connect to our global servers, amplifying the execution speed of your trades. This leading-edge infrastructure underpins all Pipze Standard STP Accounts. Through our Equinix fibre optic network, we ensure traders experience unparalleled rapidity in executing each trade, reinforcing our commitment to providing a superior trading experience.",
        ],
        image: { file: "lightning-fast-execution-through-the-equinix-fibre-optic-network.webp", width: 948, height: 691 },
      },
      {
        title: "Powerful platforms",
        paragraphs: [
          "We offer the popular MetaTrader 5 (MT5) platforms that you can fully customize.",
          "These platforms give you quick and easy access to a range of markets and also allow you to trade on the move with our proprietary mobile app.",
        ],
        image: { file: "powerful-platforms.webp", width: 949, height: 691 },
      },
    ],
    spreadsTitle: "Experience Our STP based Tight Spreads Today",
    faqs: [
      {
        q: "What is the minimum deposit for a Pipze Standard STP Account?",
        a: "The minimum deposit for a Pipze Standard STP Account is $0, allowing you to start trading with ease.",
      },
      {
        q: "What is a Standard Account in Forex Trading?",
        a: "A Standard Forex Account is a typical retail trading account offering access to popular currency pairs, commodities, and more with standard lot sizes and flexible leverage options.",
      },
      {
        q: "What is an STP Forex Broker?",
        a: "An STP (Straight Through Processing) Forex Broker routes your orders directly to liquidity providers, ensuring faster execution without dealing desk intervention.",
      },
      {
        q: "What is a Standard STP Account?",
        a: "A Standard STP Account with Pipze is designed for retail traders, offering direct market access, transparent pricing, and low spreads without dealing desk interference.",
      },
      {
        q: "What is the difference between a Zero Spread account and a Standard STP account?",
        a: "A Zero Spread account provides direct market access with lower spreads but higher commissions, whereas a Standard STP account offers direct market access with tight spreads and no commissions.",
      },
    ],
  },

  "zero-spread": {
    slug: "zero-spread",
    href: "/forex-trading-accounts/zero-spread",
    tab: "Zero Spread",
    title: "Zero Spread Account",
    heroText: tightSpreadsHero,
    stats: [{ value: "0.0", label: "spreads from" }, { value: "$5000", label: "minimum deposit" }, depositFees],
    whatIsTitle: "What is a Zero Spread Trading Account?",
    whatIs: [
      "The Pipze Zero Spread Account is an advanced trading account meticulously designed for professional traders seeking the optimum trading conditions. This account ensures minimal commissions, zero spread, and an ironclad trading environment, setting a new standard in the trading industry.",
      "Tailored for the needs of professional and institutional traders, including hedge fund managers, the Pro account is a powerhouse of trading capabilities, offering advanced features to traders in Thailand, Philippines, and beyond. At just USD$24.00 commission per lot per side, it provides an adrenaline-infused trading environment, enabling you to fully unleash your trading strategies without constraints.",
    ],
    advantagesTitle: "Advantage of Pipze Zero Spread Account",
    advantages: [
      {
        title: "Trade with the lowest ECN commission to date",
        paragraphs: [
          "Experience unmatched trading conditions with the Pipze Standard STP Account, offering industry–leading spreads that give you a clear advantage in the forex trading world.",
          "Our top–tier liquidity providers ensure deep liquidity levels, enabling us to offer our valued clients the tightest spreads across our genuine Standard STP Accounts. Whether you are trading from Philippines, Thailand, or beyond, gain a competitive edge by trading with us and enjoy the most favourable spreads available in the market.",
        ],
        image: { file: "trade-with-the-lowest-ecn-commission-to-date.webp", width: 362, height: 417 },
      },
      {
        title: "Experience Zero Spread Transparency",
        paragraphs: [
          "Leveraging the Pipze Standard STP Account ensures that your trades are always conducted with the most prominent liquidity providers through the robust Pipze oneZero MT5 Bridge.",
          "Our top–tier liquidity providers ensure deep liquidity levels, enabling us to offer our valued clients the tightest spreads across our genuine Standard STP Accounts. Whether you are trading from Philippines, Thailand, or beyond, gain a competitive edge by trading with us and enjoy the most favourable spreads available in the market.",
        ],
        image: { file: "experience-pro-ecn-transparency.webp", width: 434, height: 434 },
      },
      {
        title: "Trade your Zero Spread account anywhere, anytime",
        paragraphs: [
          "At Pipze, we understand the need of our traders to access their trading accounts promptly. Whether you are from Philippines, Thailand, or beyond, you can be ensured quick access to your trading accounts at any time of day. Hence, we provide an array of trading platforms accessible via web, tablet, or mobile.",
          "By integrating the Zero Spread account with the robust MT5 platforms as well as our mobile app, we ensure professional traders secure, speedy, and steadfast access to their accounts whenever and wherever they require it.",
        ],
        image: { file: "trade-pro-ecn.webp", width: 592, height: 463 },
      },
      {
        title: "Execute your trades with unmatched precision and speed",
        paragraphs: [
          "The Pipze Zero Spread account offers traders, including those in Philippines, Thailand, and beyond, direct connectivity to our global Equinix servers through our fiber optic network.",
          "Client orders, regardless of size (1 lot or 40 lots), are filled instantly. Our Zero Spread prioritises prices to facilitate real-time execution of large trades across multiple liquidity providers. This ensures that you obtain the best price and experience no requotes.",
        ],
        image: { file: "execute-your-trades-with-unmatched-precision-and-speed.webp", width: 470, height: 470 },
      },
    ],
    spreadsTitle: "Experience Our PRO Based Tight Spreads Today",
    faqs: [
      {
        q: "What is a Zero Spread Account?",
        a: "The Zero Spread Account is a high-performance trading account designed for advanced traders. It offers direct market access with raw spreads, ultra-fast execution, and minimal latency.",
      },
      {
        q: "What are the main benefits of a Zero Spread Account?",
        a: "You get raw spreads from 0.0 pips, low commissions, access to deep liquidity, and faster order execution — ideal for scalpers, day traders, and algorithmic traders.",
      },
      {
        q: "Is there a minimum deposit requirement for the Zero Spread Account?",
        a: "Yes, the Zero Spread Account typically requires a higher minimum deposit than standard accounts. Check Pipze’s account page for the exact amount.",
      },
      {
        q: "Who should use a Zero Spread Account?",
        a: "It’s best suited for experienced traders, professionals, and institutions looking for tighter spreads, better pricing, and high-speed execution.",
      },
      {
        q: "Can I use Expert Advisors (EAs) on a Zero Spread Account?",
        a: "Yes, the Zero Spread Account is fully compatible with EAs and automated trading strategies, giving you full control over how you trade.",
      },
    ],
  },

  ecn: {
    slug: "ecn",
    href: "/forex-trading-accounts/ecn",
    tab: "ECN",
    title: "ECN Account",
    heroText: tightSpreadsHero,
    stats: [{ value: "0.0", label: "spreads from" }, { value: "$1000", label: "minimum deposit" }, depositFees],
    whatIsTitle: "What is a ECN Trading Account?",
    whatIs: [
      "The Pipze ECN Account is an advanced trading account meticulously designed for professional traders seeking the optimum trading conditions. This account ensures minimal commissions, zero spread, and an ironclad trading environment, setting a new standard in the trading industry.",
      "Tailored for the needs of professional and institutional traders, including hedge fund managers, the Pro account is a powerhouse of trading capabilities, offering advanced features to traders in Thailand, Philippines, and beyond. At just USD$7.00 commission per lot per side, it provides an adrenaline-infused trading environment, enabling you to fully unleash your trading strategies without constraints.",
    ],
    advantagesTitle: "Advantage of Pipze ECN Account",
    advantages: [
      {
        title: "Trade with the lowest ECN commission to date",
        paragraphs: [
          "Experience unmatched trading conditions with the Pipze ECN Account, offering industry–leading spreads that give you a clear advantage in the forex trading world.",
          "Our top–tier liquidity providers ensure deep liquidity levels, enabling us to offer our valued clients the tightest spreads across our genuine ECN Accounts. Whether you are trading from Philippines, Thailand, or beyond, gain a competitive edge by trading with us and enjoy the most favourable spreads available in the market.",
        ],
        image: { file: "trade-with-the-lowest-ecn-commission-to-date.webp", width: 362, height: 417 },
      },
      {
        title: "Experience ECN Transparency",
        paragraphs: [
          "Leveraging the Pipze ECN Account ensures that your trades are always conducted with the most prominent liquidity providers through the robust Pipze oneZero MT5 Bridge.",
          "Our top–tier liquidity providers ensure deep liquidity levels, enabling us to offer our valued clients the tightest spreads across our genuine ECN Accounts. Whether you are trading from Philippines, Thailand, or beyond, gain a competitive edge by trading with us and enjoy the most favorable spreads available in the market.",
        ],
        image: { file: "experience-pro-ecn-transparency.webp", width: 434, height: 434 },
      },
      {
        title: "Trade your ECN account anywhere, anytime",
        paragraphs: [
          "At Pipze, we understand the need of our traders to access their trading accounts promptly. Whether you are from Philippines, Thailand, or beyond, you can be ensured quick access to your trading accounts at any time of day. Hence, we provide an array of trading platforms accessible via web, tablet, or mobile.",
          "By integrating the ECN account with the robust MT5 platforms as well as our mobile app, we ensure professional traders secure, speedy, and steadfast access to their accounts whenever and wherever they require it.",
        ],
        image: { file: "trade-pro-ecn.webp", width: 592, height: 463 },
      },
      {
        title: "Execute your trades with unmatched precision and speed",
        paragraphs: [
          "The Pipze ECN account offers traders, including those in Philippines, Thailand, and beyond, direct connectivity to our global Equinix servers through our fiber optic network.",
          "Client orders, regardless of size (1 lot or 40 lots), are filled instantly. Our ECN prioritises prices to facilitate real-time execution of large trades across multiple liquidity providers. This ensures that you obtain the best price and experience no requotes.",
        ],
        image: { file: "execute-your-trades-with-unmatched-precision-and-speed.webp", width: 470, height: 470 },
      },
    ],
    spreadsTitle: "Experience Our PRO Based Tight Spreads Today",
    faqs: [
      {
        q: "What are the benefits of switching to the ECN account?",
        a: "The ECN account offers direct access to the interbank market, providing tighter spreads, faster execution, and lower slippage, which is ideal for high-volume traders and professionals.",
      },
      {
        q: "What is the difference between a Zero Spread account and a ECN account?",
        a: "A Zero Spread account provides direct market access with lower spreads but comes with a commission charge. A PRO ECN account offers tighter spreads with a slightly higher commission but is optimized for higher trading volumes with faster execution.",
      },
      {
        q: "How do I open a ECN account?",
        a: "To open a ECN account with Pipze, simply register on the platform, complete the KYC verification, and select \"PRO ECN\" as your account type during the account opening process.",
      },
      {
        q: "What trading instruments are available on the ECN account?",
        a: "The ECN account offers access to a wide range of instruments including forex, commodities, indices, stocks, and more with direct market pricing.",
      },
    ],
  },

  "swap-free": {
    slug: "swap-free",
    href: "/forex-trading-accounts/swap-free",
    tab: "Swap Free",
    title: "Swap Free Account",
    heroText: "Hold overnight positions without extra fees, known as swaps.",
    stats: [{ value: "1.4", label: "spreads from" }, { value: "$100", label: "minimum deposit" }, depositFees],
    whatIsTitle: "What is a Swap Free Trading Account",
    whatIs: [
      "Pipze Swap free Trading Accounts are designed to exempt users from swap or interest charges that are typically incurred on overnight positions.",
      "Instead of these charges, an administration fee is applied to these positions, which is subsequently deducted from the account holder's balance.",
      "Start trading swap-free, whether you are from Philippines, Thailand, or beyond.",
      "Importantly, these Swap free Trading Accounts also cater to traders who, due to religious beliefs, are prohibited from receiving or paying swaps. This provision ensures their trading activities align with their belief.",
    ],
    advantagesTitle: "Advantage of Pipze Swap Free Account",
    advantages: [
      {
        title: "Over 1,000+ instruments",
        paragraphs: [
          "Explore our wide range of products, including forex, shares, commodities, ETFs, and bonds. Trade and utilise customisable charts, drawing tools, and indicators to trade and practise effectively.",
        ],
        image: { file: "over-1-000-instruments.webp", width: 800, height: 500 },
      },
      {
        title: "Minimum 0.01 lot trading size",
        paragraphs: [
          "Enjoy a low minimum trade size of just 0.01 lot, empowering you to execute trades with precision and control.",
          "Whether you are a beginner trader or a seasoned trader looking to fine-tune your strategies, our minimum trade size of 0.01 lot ensures that you have the freedom to navigate the markets at your own pace, without being confined by larger trade requirements.",
        ],
        image: { file: "minimum-0.01-lot-trading-size.webp", width: 593, height: 471 },
      },
      {
        title: "24/7 customer support",
        paragraphs: [
          "At Pipze, we understand the need of our traders to access their trading accounts promptly. Whether you are from Philippines, Thailand, or beyond, you can be ensured quick access to your trading accounts at any time of day. Hence, we provide an array of trading platforms accessible via web, tablet, or mobile.",
          "By integrating the PRO ECN account with the robust MT5 platforms as well as our mobile app, we ensure professional traders secure, speedy, and steadfast access to their accounts whenever and wherever they require it.",
        ],
        image: { file: "24-7-customer-support.webp", width: 556, height: 482 },
      },
      {
        title: "Multiple ways to fund your account",
        paragraphs: [
          "Fund your Pipze account easily with bank transfers, cards, e-wallets, and more — all with zero deposit fees and fast processing.",
        ],
        image: { file: "multiple-ways-to-fund-your-account.webp", width: 666, height: 489 },
      },
    ],
    spreadsTitle: "Experience Our Tight Spreads Today",
    faqs: [
      {
        q: "How do I open a Pipze Swap-Free Account?",
        a: "To open a Pipze Swap-Free Account, simply sign up on the Pipze platform, complete the verification process, and select the \"Swap-Free\" option while opening your account.",
      },
      {
        q: "How do I deposit funds into my Pipze Swap-Free Account?",
        a: "You can deposit funds into your Pipze Swap-Free Account using a variety of payment methods including bank transfer, credit/debit cards, and e-wallets. Simply log in to your account and select your preferred deposit option.",
      },
      {
        q: "How are funds segregated in Pipze?",
        a: "Pipze follows strict regulatory standards to ensure that client funds are kept separate from company funds in segregated accounts for security and transparency.",
      },
      {
        q: "How do I withdraw funds from my Pipze Swap-Free Account?",
        a: "Withdrawals from your Pipze Swap-Free Account can be made through bank transfer, credit cards, or e-wallets. Simply log into your account, go to the withdrawal section, and choose your preferred method.",
      },
      {
        q: "Are there additional fees or charges applied to Pipze Swap-Free Accounts?",
        a: "No, there are no additional fees specifically for Swap-Free Accounts. However, normal transaction fees, such as deposit or withdrawal fees, may apply depending on the payment method chosen.",
      },
    ],
  },

  cent: {
    slug: "cent",
    href: "/forex-trading-accounts/cent",
    tab: "Cent",
    title: "Cent Account",
    heroText: "Experience the power of trading in the thousands with this trading account - suitable for beginners and experienced traders.",
    stats: [{ value: "0.0", label: "spreads from" }, { value: "$50", label: "minimum deposit" }, depositFees],
    whatIsTitle: "What is a Cent Account?",
    whatIs: [
      "Made for traders looking to make small deposits, the Cent Account by Pipze is a trading account that provides access to retail trading, with your balance represented in cents instead of US dollars. The distinct feature of viewing your balance in thousands of cents allows traders to comfortably familiarise themselves with trading in the thousands.",
      "The biggest advantage of a Cent Account is that you can open an account with just $50 and start placing live trades, providing you with an opportunity to experience and practice trading firsthand with a live account.",
      "Using a Cent Account, you can trade all available CFD products such as forex, gold, silver and oil on Pipze, whether you are from Philippines, Thailand, or other regions.",
    ],
    advantagesTitle: "Advantages of Pipze CENT Account",
    advantages: [
      {
        title: "Minimum 0.01 lot trading size",
        paragraphs: [
          "With Pipze, you can enjoy the utmost flexibility in your trading, as we offer a low minimum trade size of just 0.01 lot, empowering you to execute trades with precision and control.",
          "Whether you are a beginner trader taking your first steps into the world of trading or a seasoned trader looking to fine-tune your strategies, our minimum trade size of 0.01 lot ensures that you have the freedom to navigate the markets at your own pace, without being confined by larger trade requirements.",
        ],
        image: { file: "minimum-0.01-lot-trading-size.webp", width: 593, height: 471 },
      },
      {
        title: "Low spreads and commissions",
        paragraphs: [
          "We are committed to providing transparent pricing and competitive fees, allowing traders to understand the costs associated with their trades. With tight spreads starting from 0.0, trade all our products at minimal cost.",
          "Our commitment to transparent pricing and competitive fees empowers traders to understand the costs associated with their trades enabling them to make informed trading decisions.",
        ],
        image: { file: "low-spreads-and-commissions.webp", width: 843, height: 562 },
      },
      {
        title: "Available on multiple platforms (pc, mobile)",
        paragraphs: [
          "Be empowered to execute trades anytime, anywhere, both on our website and through our convenient mobile application.",
          "Our user-friendly interface is designed to provide a seamless trading experience across various platforms and devices.",
        ],
        image: { file: "available-on-multiple-platforms-pc-mobile-.png", width: 1072, height: 544 },
      },
      {
        title: "Low latency trading",
        paragraphs: [
          "With lightning-fast execution speeds, traders from Thailand, Philippines, or other regions can seize market opportunities quickly and efficiently.",
          "No matter your trading style, you will be amazed with our trade execution speed on all Pipze Cent trading accounts.",
        ],
        image: { file: "low-latency-trading.webp", width: 775, height: 775 },
      },
    ],
    spreadsTitle: "Experience Our Tight Spreads Today",
    faqs: [
      { q: "Who should use a Cent Account?", a: "It's perfect for beginners and those testing strategies with low risk." },
      { q: "What is the minimum deposit?", a: "You can start trading with as little as $1 USD." },
      { q: "Are profits real in a Cent Account?", a: "Yes, all profits are real and fully withdrawable." },
      { q: "Can I upgrade to a Standard Account later?", a: "Yes, you can open a Standard Account anytime through your dashboard." },
    ],
  },

  demo: {
    slug: "demo",
    href: "/forex-trading-accounts/demo-trade",
    tab: "Demo",
    title: "Demo Trading Account",
    heroText: "Practise your trading with no restrictions on our unlimited demo trading account",
    stats: [{ value: "0.0", label: "spreads from" }, { value: "$0", label: "minimum deposit" }, depositFees],
    whatIsTitle: "What is a Demo Trading Account?",
    whatIs: [
      "The demo trading account allows traders to practise trading in a risk-free and secure environment with virtual funds. It serves as a platform where traders, whether from Thailand, or other countries around the world, can explore trading different products and familiarise themselves with the functionalities of the trading platform.",
      "At Pipze, we understand that becoming a better trader takes time, and this demo account will provide the perfect opportunity for traders to acquire the required skills. With this demo trading account, traders can experiment with different trading techniques, analyse market trends, and gain confidence in their decision-making abilities before venturing into live trading with a live account.",
    ],
    advantagesTitle: "Advantages of Pipze Demo Account",
    advantages: [
      {
        title: "Up to $100,000 virtual funds",
        paragraphs: [
          "Take your time and hone your trading skills in a demo environment with virtual funds of up to $100,000 before making the decision to switch to a live account.",
          "Learn and get acquainted with the trading platform before moving on to trade on a live account. When you’re ready, you can seamlessly transition to live trading by simply switching to your live account.",
        ],
        image: { file: "up-to-100-000-virtual-funds.webp", width: 490, height: 490 },
      },
      {
        title: "Practise trading till you’re ready",
        paragraphs: [
          "Practising trading on a demo account allows new traders to better understand the platform, build their strategy, and grow in confidence without risking any real capital.",
          "Demo accounts are not limited to beginners. Experienced traders can also trade on demo accounts to try out new trading strategies, tools or ideas, without incurring any real-world losses.",
        ],
        image: { file: "practise-trading-till-you-re-ready.webp", width: 949, height: 691 },
      },
      {
        title: "Expert advisors (EAs)",
        paragraphs: [
          "Enhance your trading experience by connecting your demo account to the MetaTrader 4 platform and leveraging the power of the Expert Advisors.",
          "The power of Expert Advisors allows you to utilise automated trading algorithms, saving you time and maximising efficiency. Let the Expert Advisors guide your trading strategies and provide you with the insights to navigate the markets confidently and effectively.",
        ],
        image: { file: "expert-advisors-eas-.webp", width: 560, height: 389 },
      },
      {
        title: "Access to 1,000+ instruments",
        paragraphs: [
          "Explore our wide range of products, including forex, shares, commodities, ETFs, bonds and more, even with a demo account. Trade and utilise customisable charts, drawing tools, and indicators to trade and practise effectively, catering to traders in Philippines, and other regions.",
          "The demo account offers a user-friendly platform for traders to learn how to analyse market trends of different products and understand the dynamics of each asset.",
        ],
        image: { file: "over-1-000-instruments.webp", width: 438, height: 438 },
      },
    ],
    spreadsTitle: "Experience Our Tight Spreads Today",
    faqs: [
      {
        q: "What is a Demo Trading Account?",
        a: "A Demo Account is a risk-free trading account that allows you to practice trading with virtual money in real market conditions. It helps beginners and experienced traders test strategies without using real funds.",
      },
      {
        q: "Why should I use a Demo Account on pipze.com?",
        a: "",
        list: [
          "Learn how trading works",
          "Practice using MT5 platforms",
          "Test your trading strategies",
          "Build confidence without risking real money",
        ],
      },
      {
        q: "Is the Demo Account free?",
        a: "Yes, the Demo Account is 100% free. You can sign up and start trading with virtual funds instantly — no deposit required.",
      },
      {
        q: "How much virtual money do I get in the Demo Account?",
        a: "You can choose your virtual balance during setup, typically ranging from $1,000 to $100,000, depending on your preferences.",
      },
      {
        q: "Can I lose real money with a Demo Account?",
        a: "No. Demo Accounts use virtual funds, so there is no financial risk. It's purely for practice and learning purposes.",
      },
      {
        q: "How do I open a Demo Account on pipze.com?",
        a: "It’s simple:",
        list: [
          "Register on pipze.com",
          "Choose “Open Demo Account”",
          "Select your preferred platform (MT5)",
          "Set your virtual balance and leverage",
          "Start trading instantly!",
        ],
      },
      {
        q: "What trading conditions are available in the Demo Account?",
        a: "You’ll experience real market conditions, including:",
        list: ["Live price feeds", "Real-time charts", "Spreads, swaps, and execution speeds similar to live accounts"],
      },
      {
        q: "How long can I use the Demo Account?",
        a: "Most Demo Accounts remain active for 30 to 90 days, but we also offer unlimited demo access upon request or by upgrading to certain account types.",
      },
      {
        q: "Can I switch from Demo to Live Account?",
        a: "Yes! Once you're confident, you can easily switch to a Live Trading Account with just a few clicks on pipze.com.",
      },
      {
        q: "Can I have both Demo and Live Accounts at the same time?",
        a: "Yes, absolutely. You can use both accounts side-by-side to practice and trade live at your convenience.",
      },
    ],
  },
};

export const accountTabs = Object.values(accountPages).map(({ slug, href, tab }) => ({ slug, href, tab }));
