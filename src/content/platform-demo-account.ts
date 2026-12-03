import type { FaqItem } from "@/components/inner/Faq";
import type { GlyphName } from "@/components/platform/PlatformArt";

export const demoHero = {
  title: "Demo Account",
  text: "Practise trading and test your strategies using virtual funds in our Demo Account before trading live markets.",
};

export const demoWhatIs = {
  title: "What is Demo Trading?",
  paragraphs: [
    "Demo trading lets you practice trading forex, stocks, commodities, and more without risking any real money. With a Pipze Demo Account, you receive virtual funds to test strategies, explore markets, and refine your skills—all in a safe, risk-free environment.",
    "Whether you’re in Thailand or anywhere else, demo trading helps you gain confidence and understand market dynamics before moving to live trading.",
    "At Pipze, we believe trading mastery is a journey. Our Demo Account gives you the perfect platform to experiment, analyze trends, and build your trading expertise at your own pace.",
  ],
};

export const demoWhy = {
  title: "Why Trade Demo?",
  points: [
    {
      title: "Trade With Virtual Funds",
      paragraphs: [
        "A Pipze Demo Account comes loaded with $100,000 in virtual funds. These funds are for practice only and cannot be withdrawn or used in live trading.",
        "Gain valuable hands-on experience in a risk-free setting where you can test strategies, explore the platform, and learn market dynamics—without risking real money. Perfect for familiarizing yourself with trading tools and techniques before stepping into live markets.",
      ],
    },
    {
      title: "Try New Strategies and Products",
      paragraphs: [
        "Explore a wide range of trading strategies and evaluate their performance — all without risking real capital. With a Pipze Demo Account, you can learn from both successes and setbacks, helping you sharpen your skills before entering live markets.",
        "Practice trading across various asset classes like forex, shares, commodities, and more, and build the confidence you need to trade with real funds.",
      ],
    },
    {
      title: "Test New Robots & Algorithms",
      paragraphs: [
        "The Pipze Demo Account offers a safe environment to explore and test trading robots (EAs) and algorithms — with zero financial risk.",
        "Analyze their performance, adjust settings, and optimize their behavior to align with your strategy.",
      ],
    },
  ],
};

export const demoInstruments = {
  title: "Demo Trade With These Instruments",
  text: "Diversify your trading with forex, stocks, commodities and more, without any initial capital outlay or deposits required.",
  items: [
    { label: "Forex", glyph: "coins" },
    { label: "Indices", glyph: "chart" },
    { label: "Commodities", glyph: "drop" },
    { label: "ETFs", glyph: "pie" },
    { label: "Share CFDs", glyph: "building" },
    { label: "Bonds", glyph: "scroll" },
  ] satisfies { label: string; glyph: GlyphName }[],
};

export const demoFaq: FaqItem[] = [
  { q: "What is a Forex Trading Account?", a: "A Forex trading account allows you to buy and sell currencies and other financial instruments. At PIPZE, we offer different account types tailored to suit both beginners and experienced traders." },
  { q: "How do I open a trading account with PIPZE?", a: "To open a trading account with PIPZE, simply click on the \"Open Account\" button on our website, fill in the registration form, and verify your identity. Once your account is verified, you can start trading immediately." },
  { q: "What is the minimum deposit required to start trading?", a: "The minimum deposit to start trading with PIPZE is just $100 for most account types. We believe in giving you the flexibility to start small and scale your trades as you grow." },
  { q: "What platforms can I use to trade?", a: "At PIPZE, you can trade using the MetaTrader 5 (MT5) platform, WebTrader, or our Mobile App. These platforms provide powerful tools for analysis, risk management, and trade execution." },
  { q: "Can I trade on mobile?", a: "Yes, with our PIPZE Mobile App, you can trade anywhere, anytime. Stay updated with real-time market news and execute trades quickly from your smartphone or tablet." },
  { q: "What instruments can I trade on PIPZE?", a: "You can trade over 1,000+ instruments, including Forex, Commodities, Indices, Cryptocurrencies, and more. Our platform provides access to a wide variety of markets to diversify your portfolio." },
  { q: "What are spreads and how do they work?", a: "A spread is the difference between the buy and sell price of an instrument. PIPZE offers competitive spreads starting from 0.0 pips, helping you trade at the lowest possible cost." },
  { q: "Is my money safe with PIPZE?", a: "Yes, we prioritize security and use state-of-the-art encryption technology along with comprehensive compliance protocols to ensure that your funds and personal information are always secure." },
  { q: "Do you offer educational resources for beginners?", a: "Yes, we offer free educational materials through our Academy. From video tutorials to webinars, we provide resources to help you improve your trading skills." },
  { q: "What is leverage and how does it work?", a: "Leverage allows you to control larger positions with a smaller deposit. At PIPZE, we offer leverage up to 1:500, enabling you to maximize your potential profits while managing your risk." },
  { q: "How do I withdraw funds from my trading account?", a: "To withdraw funds, simply log into your account, go to the withdrawals section, and select your preferred payment method. Withdrawals are processed quickly to ensure you have access to your funds." },
  { q: "What are the trading hours?", a: "Forex markets are open 24/5 (Monday to Friday). You can trade whenever the markets are active, depending on the instruments you are trading." },
  { q: "Do you offer customer support?", a: "Yes, PIPZE provides continuous customer support through live chat, email, and phone. Our expert team is ready to assist you with any questions or concerns you may have." },
  { q: "What are the fees for withdrawing funds?", a: "We offer no withdrawal fees for most payment methods. However, fees may apply depending on the payment provider or method you choose." },
];
